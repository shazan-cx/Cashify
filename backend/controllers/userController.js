import bcrypt from 'bcryptjs';
import { supabase } from '../config/supabase.js';

export const getUserProfile = async (req, res) => {
  try {
    const { data: user, error: userError } = await supabase.from('users').select('id, email').eq('id', req.userId).maybeSingle();
    if (userError) throw userError;

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const { data: profile, error: profileError } = await supabase.from('profiles').select('*').eq('user_id', user.id).maybeSingle();

    res.json({
      success: true,
      data: {
        id: user.id,
        email: user.email,
        name: profile ? `${profile.first_name} ${profile.last_name || ''}`.trim() : '',
        phone: profile?.phone || '',
        avatar: profile?.avatar_url || ''
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateUserProfile = async (req, res) => {
  try {
    const { name, phone, address, profileImage } = req.body; // legacy fields
    
    let profileUpdates = {};
    if (name) {
      const names = name.split(' ');
      profileUpdates.first_name = names[0];
      profileUpdates.last_name = names.slice(1).join(' ') || '';
    }
    if (phone) profileUpdates.phone = phone;
    
    // Address wasn't typically part of profile in supabase_schema, we have an addresses table, so we ignore it here or just add to profile logic
    // profileImage wasn't fully supported but could map to avatar_url
    if (profileImage) profileUpdates.avatar_url = profileImage;

    const { data: profile, error } = await supabase.from('profiles')
      .update(profileUpdates)
      .eq('user_id', req.userId)
      .select()
      .maybeSingle();

    if (error) throw error;

    res.json({
      success: true,
      message: 'Profile updated successfully',
      data: profile
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword, confirmPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({ success: false, message: 'Please provide all required fields' });
    }
    if (newPassword !== confirmPassword) {
      return res.status(400).json({ success: false, message: 'Passwords do not match' });
    }

    const { data: user, error } = await supabase.from('users').select('*').eq('id', req.userId).maybeSingle();
    if (error) throw error;

    const isPasswordValid = await bcrypt.compare(currentPassword, user.password_hash);
    if (!isPasswordValid) {
      return res.status(401).json({ success: false, message: 'Current password is incorrect' });
    }

    const salt = await bcrypt.genSalt(10);
    const password_hash = await bcrypt.hash(newPassword, salt);

    const { error: updateError } = await supabase.from('users').update({ password_hash }).eq('id', req.userId);
    if (updateError) throw updateError;

    res.json({ success: true, message: 'Password changed successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getAllUsers = async (req, res) => {
  try {
    const { data: users, error } = await supabase.from('users').select('id, email, profiles(first_name, last_name, phone)');
    if (error) throw error;

    const mappedData = users.map(u => ({
      id: u.id,
      email: u.email,
      name: u.profiles ? `${u.profiles.first_name} ${u.profiles.last_name || ''}`.trim() : 'User',
      phone: u.profiles?.phone
    }));

    res.json({ success: true, data: mappedData });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const { data: user, error } = await supabase.from('users').delete().eq('id', req.params.id).select().maybeSingle();
    if (error) throw error;
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });

    res.json({ success: true, message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
