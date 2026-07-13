'use server';

import { supabaseAdmin } from '@/lib/supabase';
import type { Testimonial, ApiResponse } from '@/types';

/**
 * Get all testimonials
 */
export async function getTestimonials() {
  try {
    const { data, error } = await supabaseAdmin
      .from('testimonials')
      .select('*')
      .eq('published', true)
      .order('created_at', { ascending: false });

    if (error) throw error;

    return {
      success: true,
      data: data || [],
    };
  } catch (error) {
    console.error('Get testimonials error:', error);
    return {
      success: false,
      error: 'Failed to fetch testimonials',
    };
  }
}

/**
 * Get featured testimonials
 */
export async function getFeaturedTestimonials(limit: number = 3) {
  try {
    const { data, error } = await supabaseAdmin
      .from('testimonials')
      .select('*')
      .eq('published', true)
      .eq('featured', true)
      .limit(limit);

    if (error) throw error;

    return {
      success: true,
      data: data || [],
    };
  } catch (error) {
    console.error('Get featured testimonials error:', error);
    return {
      success: false,
      error: 'Failed to fetch testimonials',
    };
  }
}

/**
 * Create testimonial (admin)
 */
export async function createTestimonial(
  data: Omit<Testimonial, 'id' | 'created_at' | 'updated_at'>
) {
  try {
    const { data: testimonial, error } = await supabaseAdmin
      .from('testimonials')
      .insert([data])
      .select()
      .single();

    if (error) throw error;

    return {
      success: true,
      data: testimonial,
    };
  } catch (error) {
    console.error('Create testimonial error:', error);
    return {
      success: false,
      error: 'Failed to create testimonial',
    };
  }
}

/**
 * Update testimonial (admin)
 */
export async function updateTestimonial(
  id: string,
  data: Partial<Testimonial>
) {
  try {
    const { data: testimonial, error } = await supabaseAdmin
      .from('testimonials')
      .update({ ...data, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;

    return {
      success: true,
      data: testimonial,
    };
  } catch (error) {
    console.error('Update testimonial error:', error);
    return {
      success: false,
      error: 'Failed to update testimonial',
    };
  }
}

/**
 * Delete testimonial (admin)
 */
export async function deleteTestimonial(id: string) {
  try {
    const { error } = await supabaseAdmin
      .from('testimonials')
      .delete()
      .eq('id', id);

    if (error) throw error;

    return {
      success: true,
      message: 'Testimonial deleted successfully',
    };
  } catch (error) {
    console.error('Delete testimonial error:', error);
    return {
      success: false,
      error: 'Failed to delete testimonial',
    };
  }
}
