import { supabase } from '../lib/supabaseClient';

export async function fetchPostLikes(postId, userId = null) {
  const [{ count }, likedResult] = await Promise.all([
    supabase
      .from('post_likes')
      .select('*', { count: 'exact', head: true })
      .eq('post_id', postId),
    userId
      ? supabase
          .from('post_likes')
          .select('user_id')
          .eq('post_id', postId)
          .eq('user_id', userId)
          .maybeSingle()
      : Promise.resolve({ data: null }),
  ]);

  return { count: count ?? 0, liked: !!likedResult.data };
}

export async function fetchLikedPosts(userId) {
  const { data, error } = await supabase
    .from('post_likes')
    .select('created_at, posts!post_likes_post_id_fkey(id, title, view_count, created_at, profiles!posts_user_id_fkey(nickname))')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data.map((row) => row.posts).filter(Boolean);
}

export async function toggleLike(postId, userId) {
  const { data: existing } = await supabase
    .from('post_likes')
    .select('user_id')
    .eq('post_id', postId)
    .eq('user_id', userId)
    .maybeSingle();

  if (existing) {
    await supabase.from('post_likes').delete().eq('post_id', postId).eq('user_id', userId);
  } else {
    await supabase.from('post_likes').insert({ post_id: postId, user_id: userId });
  }

  const { count } = await supabase
    .from('post_likes')
    .select('*', { count: 'exact', head: true })
    .eq('post_id', postId);

  return { liked: !existing, count: count ?? 0 };
}
