import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { supabase } from '../config/supabase.js';

const generateToken = (id, role) => {
  return jwt.sign(
    { id, role },
    process.env.JWT_SECRET || 'ecommerce_secret_key_change_in_production',
    { expiresIn: process.env.JWT_EXPIRE || '7d' }
  );
};

export const register = async (req, res) => {
  try {
    const { name, email, password, confirmPassword } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide all required fields' });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ success: false, message: 'Passwords do not match' });
    }

    // Check if user exists
    const { data: existingUser } = await supabase.from('users').select('id').eq('email', email).maybeSingle();
    if (existingUser) {
      return res.status(400).json({ success: false, message: 'Email already registered' });
    }

    // Pass hash
    const salt = await bcrypt.genSalt(10);
    const password_hash = await bcrypt.hash(password, salt);

    // Create user in users table
    const { data: user, error: userError } = await supabase.from('users').insert({
      email,
      password_hash
    }).select().single();

    if (userError) throw userError;

    // Create profile
    const names = name.split(' ');
    const first_name = names[0];
    const last_name = names.slice(1).join(' ') || '';

    const { data: profile, error: profileError } = await supabase.from('profiles').insert({
      user_id: user.id,
      first_name,
      last_name
    }).select().single();

    if (profileError) {
      // rollback
      await supabase.from('users').delete().eq('id', user.id);
      throw profileError;
    }

    // Hardcode role to user for now since schema doesn't have roles
    const role = 'user';
    const token = generateToken(user.id, role);

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      token,
      user: { id: user.id, email: user.email, name, role }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide email and password' });
    }

    // Find user
    const { data: user, error } = await supabase.from('users').select('*').eq('email', email).maybeSingle();
    if (error) throw error;
    
    if (!user || (!user.password_hash && password)) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    // Check password
    const isPasswordValid = await bcrypt.compare(password, user.password_hash);
    if (!isPasswordValid) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    // Find profile
    const { data: profile } = await supabase.from('profiles').select('*').eq('user_id', user.id).maybeSingle();
    const name = profile ? `${profile.first_name} ${profile.last_name || ''}`.trim() : 'User';

    const token = generateToken(user.id, 'user');

    res.json({
      success: true,
      message: 'Logged in successfully',
      token,
      user: { id: user.id, email: user.email, name, role: 'user' }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getCurrentUser = async (req, res) => {
  try {
    const { data: user, error } = await supabase.from('users').select('id, email').eq('id', req.userId).maybeSingle();
    if (error) throw error;

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const { data: profile } = await supabase.from('profiles').select('*').eq('user_id', user.id).maybeSingle();
    const name = profile ? `${profile.first_name} ${profile.last_name || ''}`.trim() : 'User';

    res.json({
      success: true,
      user: { id: user.id, email: user.email, name, role: 'user' }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
