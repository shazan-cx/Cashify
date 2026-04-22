import { supabase } from '../config/supabase.js';

export const createOrder = async (req, res) => {
  try {
    const { items, shippingAddress, paymentMethod, discountCode } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ success: false, message: 'Order must have at least one item' });
    }

    let subtotal = 0;
    const orderItems = [];

    // Verify products and calculate totals
    for (const item of items) {
      // Find product
      const { data: product, error } = await supabase.from('products').select('*').eq('id', item.productId).maybeSingle();
      
      if (error || !product) {
        return res.status(404).json({ success: false, message: `Product ${item.productId} not found` });
      }

      if (product.stock < item.quantity) {
        return res.status(400).json({ success: false, message: `Not enough stock for ${product.name}` });
      }

      orderItems.push({
        product_id: product.id,
        quantity: item.quantity,
        price: product.price // Save snapshot price
      });

      subtotal += product.price * item.quantity;
      
      // Update stock
      await supabase.from('products').update({ stock: product.stock - item.quantity }).eq('id', product.id);
    }

    const tax = subtotal * 0.18; // 18% tax
    const shippingCost = subtotal > 50000 ? 0 : 99; // Free shipping above 50000
    const discountAmount = 0; 
    const total_amount = subtotal + tax + shippingCost - discountAmount;

    // Create a mock address entry if needed, but schema requires address_id in orders. To keep it simple, we'll bypass address relation or insert one if not exists.
    // For now, let's insert the address to get an ID.
    const { data: addressData } = await supabase.from('addresses').insert({
      user_id: req.userId,
      street_address: shippingAddress.street || 'N/A',
      city: shippingAddress.city || 'N/A',
      state: shippingAddress.state || 'N/A',
      postal_code: shippingAddress.postalCode || 'N/A',
      country: shippingAddress.country || 'N/A'
    }).select('id').maybeSingle();

    // Create Order
    const { data: order, error: orderError } = await supabase.from('orders').insert({
      user_id: req.userId,
      address_id: addressData?.id || null,
      total_amount,
      status: 'pending'
    }).select().single();

    if (orderError) throw orderError;

    // Create Order Items
    for (const oi of orderItems) {
      await supabase.from('order_items').insert({
        order_id: order.id,
        product_id: oi.product_id,
        quantity: oi.quantity,
        price: oi.price
      });
    }

    // Insert Payment Entry (from previous schema)
    await supabase.from('payments').insert({
      order_id: order.id,
      payment_method: paymentMethod || 'cod',
      status: 'pending'
    });

    res.status(201).json({
      success: true,
      message: 'Order created successfully',
      data: order
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getUserOrders = async (req, res) => {
  try {
    const { data: orders, error } = await supabase.from('orders')
      .select('*, order_items(*, products(*)), payments(*)')
      .eq('user_id', req.userId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    res.json({ success: true, data: orders });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getOrderById = async (req, res) => {
  try {
    const { data: order, error } = await supabase.from('orders')
      .select('*, order_items(*, products(*)), addresses(*), payments(*)')
      .eq('id', req.params.id)
      .maybeSingle();

    if (error) throw error;
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });

    if (order.user_id !== req.userId && req.userRole !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to view this order' });
    }

    res.json({ success: true, data: order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateOrderStatus = async (req, res) => {
  try {
    const { orderStatus, paymentStatus } = req.body;

    const { data: order, error } = await supabase.from('orders')
      .update({ status: orderStatus })
      .eq('id', req.params.id)
      .select()
      .maybeSingle();

    if (error) throw error;
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });

    if (paymentStatus) {
      await supabase.from('payments').update({ status: paymentStatus }).eq('order_id', order.id);
    }

    res.json({ success: true, message: 'Order updated successfully', data: order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getAllOrders = async (req, res) => {
  try {
    const { data: orders, error } = await supabase.from('orders')
      .select('*, users(email), payments(status), address_id')
      .order('created_at', { ascending: false });

    if (error) throw error;
    res.json({ success: true, data: orders });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const cancelOrder = async (req, res) => {
  try {
    const { data: order, error } = await supabase.from('orders').select('*').eq('id', req.params.id).maybeSingle();
    if (error) throw error;
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });

    if (order.user_id !== req.userId && req.userRole !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    // Restore stock
    const { data: items } = await supabase.from('order_items').select('*').eq('order_id', order.id);
    for (const item of (items || [])) {
      const { data: p } = await supabase.from('products').select('stock').eq('id', item.product_id).maybeSingle();
      if (p) {
        await supabase.from('products').update({ stock: p.stock + item.quantity }).eq('id', item.product_id);
      }
    }

    const { data: updatedOrder } = await supabase.from('orders').update({ status: 'cancelled' }).eq('id', order.id).select().single();

    res.json({ success: true, message: 'Order cancelled successfully', data: updatedOrder });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
