import { supabase, isSupabaseConfigured } from './supabase';
import type { AdminUser, ContactMessage } from '../types';

export type CmsCollectionName =
  | 'projects'
  | 'categories'
  | 'services'
  | 'experiences'
  | 'education'
  | 'skill_capabilities'
  | 'skill_tools'
  | 'clients'
  | 'testimonials'
  | 'media';

export interface CmsItemRow<T = any> {
  collection: CmsCollectionName;
  id: string;
  sort_order: number;
  data: T;
}

function requireClient() {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error('Supabase belum dikonfigurasi. Isi VITE_SUPABASE_URL dan VITE_SUPABASE_ANON_KEY.');
  }
  return supabase;
}

export async function getAdminProfile(userId: string): Promise<AdminUser | null> {
  const client = requireClient();
  const { data, error } = await client
    .from('admin_users')
    .select('user_id,email,role,created_at')
    .eq('user_id', userId)
    .maybeSingle();

  if (error) throw error;
  if (!data) return null;

  return {
    id: data.user_id,
    email: data.email || '',
    role: data.role,
    created_at: data.created_at,
  } as AdminUser;
}

export async function fetchSingletons(): Promise<Record<string, any>> {
  const client = requireClient();
  const { data, error } = await client.from('cms_singletons').select('key,data');
  if (error) throw error;
  return Object.fromEntries((data || []).map((row: any) => [row.key, row.data]));
}

export async function upsertSingleton(key: string, data: any): Promise<void> {
  const client = requireClient();
  const { error } = await client.from('cms_singletons').upsert(
    { key, data, updated_at: new Date().toISOString() },
    { onConflict: 'key' }
  );
  if (error) throw error;
}

export async function fetchCmsItems(): Promise<CmsItemRow[]> {
  const client = requireClient();
  const { data, error } = await client
    .from('cms_items')
    .select('collection,id,sort_order,data')
    .order('collection', { ascending: true })
    .order('sort_order', { ascending: true });
  if (error) throw error;
  return (data || []) as CmsItemRow[];
}

export async function upsertCmsItem(collection: CmsCollectionName, item: any): Promise<void> {
  const client = requireClient();
  const payload = {
    ...item,
    id: item.id,
    sort_order: Number(item.sort_order ?? 0),
  };
  const { error } = await client.from('cms_items').upsert(
    {
      collection,
      id: item.id,
      sort_order: Number(item.sort_order ?? 0),
      data: payload,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'collection,id' }
  );
  if (error) throw error;
}

export async function upsertCmsItems(collection: CmsCollectionName, items: any[]): Promise<void> {
  if (!items.length) return;
  const client = requireClient();
  const now = new Date().toISOString();
  const rows = items.map((item) => ({
    collection,
    id: item.id,
    sort_order: Number(item.sort_order ?? 0),
    data: item,
    updated_at: now,
  }));
  const { error } = await client.from('cms_items').upsert(rows, { onConflict: 'collection,id' });
  if (error) throw error;
}

export async function deleteCmsItem(collection: CmsCollectionName, id: string): Promise<void> {
  const client = requireClient();
  const { error } = await client.from('cms_items').delete().eq('collection', collection).eq('id', id);
  if (error) throw error;
}

export async function fetchMessages(): Promise<ContactMessage[]> {
  const client = requireClient();
  const { data, error } = await client
    .from('contact_messages')
    .select('id,name,email,phone,company,project_type,budget_range,message,status,created_at')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return (data || []) as ContactMessage[];
}

export async function createContactMessage(
  message: Omit<ContactMessage, 'id' | 'created_at' | 'status'>
): Promise<ContactMessage> {
  const client = requireClient();
  const { data, error } = await client
    .from('contact_messages')
    .insert({ ...message, status: 'unread' })
    .select('id,name,email,phone,company,project_type,budget_range,message,status,created_at')
    .single();
  if (error) throw error;
  return data as ContactMessage;
}

export async function setContactMessageStatus(
  id: string,
  status: ContactMessage['status']
): Promise<void> {
  const client = requireClient();
  const { error } = await client.from('contact_messages').update({ status }).eq('id', id);
  if (error) throw error;
}

export async function removeContactMessage(id: string): Promise<void> {
  const client = requireClient();
  const { error } = await client.from('contact_messages').delete().eq('id', id);
  if (error) throw error;
}
