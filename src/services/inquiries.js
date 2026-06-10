import { supabase } from '../lib/supabaseClient';

export async function submitInquiry({ userId, name, email, title, content }) {
  const { data, error } = await supabase
    .from('inquiries')
    .insert({ user_id: userId ?? null, name, email, title, content })
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function fetchMyInquiries(userId) {
  const { data, error } = await supabase
    .from('inquiries')
    .select('id, title, status, created_at, answered_at')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data;
}

export async function fetchMyInquiry(id) {
  const { data, error } = await supabase
    .from('inquiries')
    .select('*')
    .eq('id', id)
    .single();
  if (error) throw error;
  return data;
}

// 관리자 전용
export async function fetchAllInquiries() {
  const { data, error } = await supabase
    .from('inquiries')
    .select('id, name, email, title, status, created_at, user_id')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data;
}

export async function fetchInquiryForAdmin(id) {
  const { data, error } = await supabase
    .from('inquiries')
    .select('*')
    .eq('id', id)
    .single();
  if (error) throw error;
  return data;
}

export async function answerInquiry(id, { answer, answeredBy }) {
  const { data, error } = await supabase
    .from('inquiries')
    .update({
      answer,
      answered_by: answeredBy,
      answered_at: new Date().toISOString(),
      status: 'answered',
    })
    .eq('id', id)
    .select()
    .single();
  if (error) throw error;
  return data;
}
