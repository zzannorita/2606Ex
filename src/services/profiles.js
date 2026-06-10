import { supabase } from '../lib/supabaseClient';

export async function checkNicknameAvailable(nickname, excludeUserId = null) {
  let query = supabase.from('profiles').select('id').eq('nickname', nickname);
  if (excludeUserId) query = query.neq('id', excludeUserId);
  const { data, error } = await query.maybeSingle();
  if (error) throw error;
  return data === null;
}

export async function fetchProfile(userId) {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();
  if (error) throw error;
  return data;
}

export async function updateProfile(userId, { nickname, avatar_url }) {
  const { data, error } = await supabase
    .from('profiles')
    .update({ nickname, avatar_url })
    .eq('id', userId)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function uploadAvatar(userId, file) {
  const ext = file.name.split('.').pop();
  const path = `${userId}/avatar.${ext}`;

  const { error: uploadError } = await supabase.storage
    .from('avatars')
    .upload(path, file, { upsert: true });
  if (uploadError) throw uploadError;

  const { data } = supabase.storage.from('avatars').getPublicUrl(path);
  // 캐시 무효화를 위해 타임스탬프 쿼리 추가
  return `${data.publicUrl}?t=${Date.now()}`;
}
