'use server';

import { supabaseAdmin } from '@/lib/supabase';
import type { Service, ApiResponse } from '@/types';

/**
 * Get all services
 */
export async function getServices() {
  try {
    const { data, error } = await supabaseAdmin
      .from('services')
      .select('*')
      .eq('published', true)
      .order('created_at', { ascending: false });

    if (error) throw error;

    return {
      success: true,
      data: data || [],
    };
  } catch (error) {
    console.error('Get services error:', error);
    return {
      success: false,
      error: 'Failed to fetch services',
    };
  }
}

/**
 * Get service by slug
 */
export async function getServiceBySlug(slug: string) {
  try {
    const { data, error } = await supabaseAdmin
      .from('services')
      .select('*')
      .eq('slug', slug)
      .eq('published', true)
      .single();

    if (error) throw error;

    return {
      success: true,
      data,
    };
  } catch (error) {
    console.error('Get service by slug error:', error);
    return {
      success: false,
      error: 'Service not found',
    };
  }
}

/**
 * Create service (admin)
 */
export async function createService(data: Omit<Service, 'id' | 'created_at' | 'updated_at'>) {
  try {
    const { data: service, error } = await supabaseAdmin
      .from('services')
      .insert([data])
      .select()
      .single();

    if (error) throw error;

    return {
      success: true,
      data: service,
    };
  } catch (error) {
    console.error('Create service error:', error);
    return {
      success: false,
      error: 'Failed to create service',
    };
  }
}

/**
 * Update service (admin)
 */
export async function updateService(id: string, data: Partial<Service>) {
  try {
    const { data: service, error } = await supabaseAdmin
      .from('services')
      .update({ ...data, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;

    return {
      success: true,
      data: service,
    };
  } catch (error) {
    console.error('Update service error:', error);
    return {
      success: false,
      error: 'Failed to update service',
    };
  }
}

/**
 * Delete service (admin)
 */
export async function deleteService(id: string) {
  try {
    const { error } = await supabaseAdmin
      .from('services')
      .delete()
      .eq('id', id);

    if (error) throw error;

    return {
      success: true,
      message: 'Service deleted successfully',
    };
  } catch (error) {
    console.error('Delete service error:', error);
    return {
      success: false,
      error: 'Failed to delete service',
    };
  }
}
