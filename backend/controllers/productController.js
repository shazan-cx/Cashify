import { supabase } from '../config/supabase.js';

export const getAllProducts = async (req, res) => {
  try {
    const { category, search, page = 1, limit = 12 } = req.query;
    
    let query = supabase.from('products').select('*', { count: 'exact' });
    
    // Filter by category
    if (category && category !== 'All') {
      // Find category id if a name is sent
      const { data: cat } = await supabase.from('categories').select('id').ilike('name', category).maybeSingle();
      if (cat) {
        query = query.eq('category_id', cat.id);
      } else {
        // Fallback if it's already an ID
        query = query.eq('category_id', category);
      }
    }
    
    // Search by name or description
    if (search) {
      query = query.or(`name.ilike.%${search}%,description.ilike.%${search}%`);
    }

    const skip = (page - 1) * limit;
    query = query.order('created_at', { ascending: false }).range(skip, skip + parseInt(limit) - 1);

    const { data: products, count, error } = await query;
    if (error) throw error;

    res.json({
      success: true,
      data: products,
      pagination: {
        total: count,
        page: parseInt(page),
        pages: Math.ceil(count / limit)
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getFeaturedProducts = async (req, res) => {
  try {
    // In our schema, we don't have a featured flag mapped yet. We can just return highly rated or first 8 items.
    const { data: products, error } = await supabase.from('products').select('*').limit(8);
    if (error) throw error;
    res.json({ success: true, data: products });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getProductById = async (req, res) => {
  try {
    const { data: product, error } = await supabase.from('products').select('*').eq('id', req.params.id).maybeSingle();
    if (error) throw error;
    
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });

    res.json({ success: true, data: product });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createProduct = async (req, res) => {
  try {
    const { name, description, price, category, image, stock } = req.body;
    const { data: product, error } = await supabase.from('products').insert({
      name,
      description,
      price,
      category_id: category || null,
      image_url: image, // Frontend sends image, DB expects image_url
      stock: stock || 100
    }).select().single();

    if (error) throw error;
    res.status(201).json({ success: true, message: 'Product created successfully', data: product });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const payloads = req.body;
    let updateData = {};
    if (payloads.name) updateData.name = payloads.name;
    if (payloads.description) updateData.description = payloads.description;
    if (payloads.price) updateData.price = payloads.price;
    if (payloads.image) updateData.image_url = payloads.image;
    if (payloads.stock) updateData.stock = payloads.stock;
    if (payloads.category) updateData.category_id = payloads.category;

    const { data: product, error } = await supabase.from('products').update(updateData).eq('id', req.params.id).select().maybeSingle();
    
    if (error) throw error;
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });

    res.json({ success: true, message: 'Product updated successfully', data: product });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const { data: product, error } = await supabase.from('products').delete().eq('id', req.params.id).select().maybeSingle();
    
    if (error) throw error;
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });

    res.json({ success: true, message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const addReview = async (req, res) => {
  // Reviews are not explicitly modeled in our basic Supabase schema, but this function is maintained for API completeness
  res.status(501).json({ success: false, message: "Reviews schema not implemented in postgres yet." });
};
