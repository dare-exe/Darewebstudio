'use server';

import { supabaseAdmin } from '@/lib/supabase';
import type { FAQ, ApiResponse } from '@/types';

/**
 * Get all FAQs
 */
export async function getFAQs() {
  try {
    const { data, error } = await supabaseAdmin
      .from('faqs')
      .select('*')
      .eq('published', true)
      .order('order', { ascending: true });

    if (error) throw error;

    return {
      success: true,
      data: data || [],
    };
  } catch (error) {
    console.error('Get FAQs error:', error);
    return {
      success: false,
      error: 'Failed to fetch FAQs',
    };
  }
}

/**
 * Get FAQs by category
 */
export async function getFAQsByCategory(category: string) {
  try {
    const { data, error } = await supabaseAdmin
      .from('faqs')
      .select('*')
      .eq('category', category)
      .eq('published', true)
      .order('order', { ascending: true });

    if (error) throw error;

    return {
      success: true,
      data: data || [],
    };
  } catch (error) {
    console.error('Get FAQs by category error:', error);
    return {
      success: false,
      error: 'Failed to fetch FAQs',
    };
  }
}

/**
 * Create FAQ (admin)
 */
export async function createFAQ(data: Omit<FAQ, 'id' | 'created_at' | 'updated_at'>) {
  try {
    const { data: faq, error } = await supabaseAdmin
      .from('faqs')
      .insert([data])
      .select()
      .single();

    if (error) throw error;

    return {
      success: true,
      data: faq,
    };
  } catch (error) {
    console.error('Create FAQ error:', error);
    return {
      success: false,
      error: 'Failed to create FAQ',
    };
  }
}

/**
 * Update FAQ (admin)
 */
export async function updateFAQ(id: string, data: Partial<FAQ>) {
  try {
    const { data: faq, error } = await supabaseAdmin
      .from('faqs')
      .update({ ...data, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;

    return {
      success: true,
      data: faq,
    };
  } catch (error) {
    console.error('Update FAQ error:', error);
    return {
      success: false,
      error: 'Failed to update FAQ',
    };
  }
}

/**
 * Delete FAQ (admin)
 */
export async function deleteFAQ(id: string) {
  try {
    const { error } = await supabaseAdmin
      .from('faqs')
      .delete()
      .eq('id', id);

    if (error) throw error;

    return {
      success: true,
      message: 'FAQ deleted successfully',
    };
  } catch (error) {
    console.error('Delete FAQ error:', error);
    return {
      success: false,
      error: 'Failed to delete FAQ',
    };
  }
}
