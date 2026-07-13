'use server';

import { supabaseAdmin } from '@/lib/supabase';
import type { BlogPost, ApiResponse, PaginatedResponse } from '@/types';

/**
 * Get all blog posts
 */
export async function getBlogPosts(
  page: number = 1,
  limit: number = 10
): Promise<ApiResponse<PaginatedResponse<BlogPost>>> {
  try {
    const start = (page - 1) * limit;

    const { data: posts, error } = await supabaseAdmin
      .from('blog_posts')
      .select('*', { count: 'exact' })
      .eq('published', true)
      .order('published_at', { ascending: false })
      .range(start, start + limit - 1);

    if (error) throw error;

    const { count } = await supabaseAdmin
      .from('blog_posts')
      .select('*', { count: 'exact', head: true })
      .eq('published', true);

    return {
      success: true,
      data: {
        data: posts || [],
        total: count || 0,
        page,
        limit,
        totalPages: Math.ceil((count || 0) / limit),
      },
    };
  } catch (error) {
    console.error('Get blog posts error:', error);
    return {
      success: false,
      error: 'Failed to fetch blog posts',
    };
  }
}

/**
 * Get blog post by slug
 */
export async function getBlogPostBySlug(slug: string) {
  try {
    const { data, error } = await supabaseAdmin
      .from('blog_posts')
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
    console.error('Get blog post error:', error);
    return {
      success: false,
      error: 'Blog post not found',
    };
  }
}

/**
 * Create blog post (admin)
 */
export async function createBlogPost(data: Omit<BlogPost, 'id' | 'created_at' | 'updated_at'>) {
  try {
    const { data: post, error } = await supabaseAdmin
      .from('blog_posts')
      .insert([data])
      .select()
      .single();

    if (error) throw error;

    return {
      success: true,
      data: post,
    };
  } catch (error) {
    console.error('Create blog post error:', error);
    return {
      success: false,
      error: 'Failed to create blog post',
    };
  }
}

/**
 * Update blog post (admin)
 */
export async function updateBlogPost(id: string, data: Partial<BlogPost>) {
  try {
    const { data: post, error } = await supabaseAdmin
      .from('blog_posts')
      .update({ ...data, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;

    return {
      success: true,
      data: post,
    };
  } catch (error) {
    console.error('Update blog post error:', error);
    return {
      success: false,
      error: 'Failed to update blog post',
    };
  }
}

/**
 * Delete blog post (admin)
 */
export async function deleteBlogPost(id: string) {
  try {
    const { error } = await supabaseAdmin
      .from('blog_posts')
      .delete()
      .eq('id', id);

    if (error) throw error;

    return {
      success: true,
      message: 'Blog post deleted successfully',
    };
  } catch (error) {
    console.error('Delete blog post error:', error);
    return {
      success: false,
      error: 'Failed to delete blog post',
    };
  }
}
