'use server';

import { supabaseAdmin } from '@/lib/supabase';
import type { Contact, ApiResponse } from '@/types';

/**
 * Create a new contact submission
 */
export async function createContact(data: {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service_interested?: string;
  message: string;
}): Promise<ApiResponse<Contact>> {
  try {
    const { data: contact, error } = await supabaseAdmin
      .from('contacts')
      .insert([{
        ...data,
        status: 'new',
      }])
      .select()
      .single();

    if (error) throw error;

    return {
      success: true,
      data: contact,
      message: 'Contact created successfully',
    };
  } catch (error) {
    console.error('Create contact error:', error);
    return {
      success: false,
      error: 'Failed to create contact',
    };
  }
}

/**
 * Get all contacts (admin)
 */
export async function getContacts(page: number = 1, limit: number = 10) {
  try {
    const start = (page - 1) * limit;

    const { data: contacts, error: countError } = await supabaseAdmin
      .from('contacts')
      .select('*', { count: 'exact' })
      .order('created_at', { ascending: false })
      .range(start, start + limit - 1);

    if (countError) throw countError;

    const { count } = await supabaseAdmin
      .from('contacts')
      .select('*', { count: 'exact', head: true });

    return {
      success: true,
      data: contacts || [],
      total: count || 0,
      page,
      limit,
      totalPages: Math.ceil((count || 0) / limit),
    };
  } catch (error) {
    console.error('Get contacts error:', error);
    return {
      success: false,
      error: 'Failed to fetch contacts',
    };
  }
}

/**
 * Update contact status
 */
export async function updateContactStatus(
  id: string,
  status: 'new' | 'read' | 'replied'
) {
  try {
    const { data, error } = await supabaseAdmin
      .from('contacts')
      .update({ status, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;

    return {
      success: true,
      data,
    };
  } catch (error) {
    console.error('Update contact status error:', error);
    return {
      success: false,
      error: 'Failed to update contact',
    };
  }
}

/**
 * Delete contact
 */
export async function deleteContact(id: string) {
  try {
    const { error } = await supabaseAdmin
      .from('contacts')
      .delete()
      .eq('id', id);

    if (error) throw error;

    return {
      success: true,
      message: 'Contact deleted successfully',
    };
  } catch (error) {
    console.error('Delete contact error:', error);
    return {
      success: false,
      error: 'Failed to delete contact',
    };
  }
}
