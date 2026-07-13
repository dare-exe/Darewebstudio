'use server';

import { supabaseAdmin } from '@/lib/supabase';
import type { Portfolio, ApiResponse, PaginatedResponse } from '@/types';

/**
 * Get all portfolio projects
 */
export async function getPortfolios(
  page: number = 1,
  limit: number = 12
): Promise<ApiResponse<PaginatedResponse<Portfolio>>> {
  try {
    const start = (page - 1) * limit;

    const { data: portfolios, error } = await supabaseAdmin
      .from('portfolios')
      .select('*', { count: 'exact' })
      .eq('published', true)
      .order('created_at', { ascending: false })
      .range(start, start + limit - 1);

    if (error) throw error;

    const { count } = await supabaseAdmin
      .from('portfolios')
      .select('*', { count: 'exact', head: true })
      .eq('published', true);

    return {
      success: true,
      data: {
        data: portfolios || [],
        total: count || 0,
        page,
        limit,
        totalPages: Math.ceil((count || 0) / limit),
      },
    };
  } catch (error) {
    console.error('Get portfolios error:', error);
    return {
      success: false,
      error: 'Failed to fetch portfolios',
    };
  }
}

/**
 * Get featured portfolio projects
 */
export async function getFeaturedPortfolios(limit: number = 3) {
  try {
    const { data, error } = await supabaseAdmin
      .from('portfolios')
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
    console.error('Get featured portfolios error:', error);
    return {
      success: false,
      error: 'Failed to fetch featured portfolios',
    };
  }
}

/**
 * Get portfolio by slug
 */
export async function getPortfolioBySlug(slug: string) {
  try {
    const { data, error } = await supabaseAdmin
      .from('portfolios')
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
    console.error('Get portfolio by slug error:', error);
    return {
      success: false,
      error: 'Portfolio not found',
    };
  }
}

/**
 * Create portfolio (admin)
 */
export async function createPortfolio(data: Omit<Portfolio, 'id' | 'created_at' | 'updated_at'>) {
  try {
    const { data: portfolio, error } = await supabaseAdmin
      .from('portfolios')
      .insert([data])
      .select()
      .single();

    if (error) throw error;

    return {
      success: true,
      data: portfolio,
    };
  } catch (error) {
    console.error('Create portfolio error:', error);
    return {
      success: false,
      error: 'Failed to create portfolio',
    };
  }
}

/**
 * Update portfolio (admin)
 */
export async function updatePortfolio(
  id: string,
  data: Partial<Portfolio>
) {
  try {
    const { data: portfolio, error } = await supabaseAdmin
      .from('portfolios')
      .update({ ...data, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;

    return {
      success: true,
      data: portfolio,
    };
  } catch (error) {
    console.error('Update portfolio error:', error);
    return {
      success: false,
      error: 'Failed to update portfolio',
    };
  }
}

/**
 * Delete portfolio (admin)
 */
export async function deletePortfolio(id: string) {
  try {
    const { error } = await supabaseAdmin
      .from('portfolios')
      .delete()
      .eq('id', id);

    if (error) throw error;

    return {
      success: true,
      message: 'Portfolio deleted successfully',
    };
  } catch (error) {
    console.error('Delete portfolio error:', error);
    return {
      success: false,
      error: 'Failed to delete portfolio',
    };
  }
}
