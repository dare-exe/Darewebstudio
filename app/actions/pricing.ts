'use server';

import { supabaseAdmin } from '@/lib/supabase';
import type { Pricing, ApiResponse } from '@/types';

/**
 * Get all pricing tiers
 */
export async function getPricingTiers() {
  try {
    const { data, error } = await supabaseAdmin
      .from('pricing')
      .select('*')
      .eq('published', true)
      .order('price', { ascending: true, nullsFirst: false });

    if (error) throw error;

    return {
      success: true,
      data: data || [],
    };
  } catch (error) {
    console.error('Get pricing tiers error:', error);
    return {
      success: false,
      error: 'Failed to fetch pricing tiers',
    };
  }
}

/**
 * Create pricing tier (admin)
 */
export async function createPricingTier(data: Omit<Pricing, 'id' | 'created_at' | 'updated_at'>) {
  try {
    const { data: pricing, error } = await supabaseAdmin
      .from('pricing')
      .insert([data])
      .select()
      .single();

    if (error) throw error;

    return {
      success: true,
      data: pricing,
    };
  } catch (error) {
    console.error('Create pricing tier error:', error);
    return {
      success: false,
      error: 'Failed to create pricing tier',
    };
  }
}

/**
 * Update pricing tier (admin)
 */
export async function updatePricingTier(id: string, data: Partial<Pricing>) {
  try {
    const { data: pricing, error } = await supabaseAdmin
      .from('pricing')
      .update({ ...data, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;

    return {
      success: true,
      data: pricing,
    };
  } catch (error) {
    console.error('Update pricing tier error:', error);
    return {
      success: false,
      error: 'Failed to update pricing tier',
    };
  }
}

/**
 * Delete pricing tier (admin)
 */
export async function deletePricingTier(id: string) {
  try {
    const { error } = await supabaseAdmin
      .from('pricing')
      .delete()
      .eq('id', id);

    if (error) throw error;

    return {
      success: true,
      message: 'Pricing tier deleted successfully',
    };
  } catch (error) {
    console.error('Delete pricing tier error:', error);
    return {
      success: false,
      error: 'Failed to delete pricing tier',
    };
  }
}
