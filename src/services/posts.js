import { supabase } from '../lib/supabaseClient';

export async function fetchPosts({ page = 1, limit = 10 } = {}) {
  const from = (page - 1) * limit;
  const { data, error, count } = await supabase
    .from('posts')
    .select('*, profiles!posts_user_id_fkey(nickname), post_likes(user_id)', { count: 'exact' })
    .order('created_at', { ascending: false })
    .range(from, from + limit - 1);
  if (error) throw error;
  return { data, count };
}

export async function fetchPost(id) {
  const { data, error } = await supabase
    .from('posts')
    .select('*, profiles!posts_user_id_fkey(nickname, avatar_url)')
    .eq('id', id)
    .single();
  if (error) throw error;
  return data;
}

export async function increaseViewCount(id, currentViewCount) {
  const { error } = await supabase
    .from('posts')
    .update({ view_count: currentViewCount + 1 })
    .eq('id', id);
  if (error) throw error;
}

export async function createPost({ userId, title, content }) {
  const { data, error } = await supabase
    .from('posts')
    .insert({ user_id: userId, title, content })
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function updatePost(id, { title, content }) {
  const { data, error } = await supabase
    .from('posts')
    .update({ title, content, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function deletePost(id) {
  const { error } = await supabase.from('posts').delete().eq('id', id);
  if (error) throw error;
}

export async function fetchMyPosts(userId) {
  const { data, error } = await supabase
    .from('posts')
    .select('id, title, view_count, created_at, post_likes(user_id)')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data;
}
