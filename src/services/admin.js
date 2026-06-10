import { supabase } from '../lib/supabaseClient';

export async function fetchDashboard() {
  const { data, error } = await supabase.rpc('get_admin_dashboard');
  if (error) throw error;
  return data;
}

export async function fetchAllUsers() {
  const { data, error } = await supabase.rpc('get_all_users');
  if (error) throw error;
  return data;
}

export async function setUserRole(targetId, newRole) {
  const { error } = await supabase.rpc('set_user_role', {
    target_id: targetId,
    new_role: newRole,
  });
  if (error) throw error;
}

export async function fetchAllPosts() {
  const { data, error } = await supabase
    .from('posts')
    .select('id, title, view_count, created_at, user_id, profiles!posts_user_id_fkey(nickname), post_likes(user_id)')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data;
}

export async function adminDeletePost(id) {
  const { error } = await supabase.from('posts').delete().eq('id', id);
  if (error) throw error;
}
