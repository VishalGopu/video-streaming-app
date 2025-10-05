import { supabase } from '@/lib/supabase';
import { NextResponse } from 'next/server';

// GET - Fetch all videos
export async function GET() {
  try {
    const { data, error } = await supabase
      .from('videos')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;

    return NextResponse.json({ videos: data }, { status: 200 });
  } catch (error) {
    console.error('Error fetching videos:', error);
    return NextResponse.json(
      { error: 'Failed to fetch videos' },
      { status: 500 }
    );
  }
}

// POST - Create new video entry
export async function POST(request) {
  try {
    const body = await request.json();
    const { title, description, video_url, thumbnail_url } = body;

    if (!title || !video_url) {
      return NextResponse.json(
        { error: 'Title and video URL are required' },
        { status: 400 }
      );
    }

    const { data, error } = await supabase
      .from('videos')
      .insert({
        title,
        description,
        video_url,
        thumbnail_url,
      })
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ video: data }, { status: 201 });
  } catch (error) {
    console.error('Error creating video:', error);
    return NextResponse.json(
      { error: 'Failed to create video' },
      { status: 500 }
    );
  }
}

// DELETE - Delete video
export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { error: 'Video ID is required' },
        { status: 400 }
      );
    }

    // Get video details first to delete files
    const { data: video } = await supabase
      .from('videos')
      .select('*')
      .eq('id', id)
      .single();

    if (video) {
      // Extract file paths from URLs
      if (video.video_url) {
        const videoPath = video.video_url.split('/').pop();
        await supabase.storage.from('videos').remove([videoPath]);
      }
      if (video.thumbnail_url) {
        const thumbnailPath = video.thumbnail_url.split('/').pop();
        await supabase.storage.from('videos').remove([thumbnailPath]);
      }
    }

    // Delete database entry
    const { error } = await supabase.from('videos').delete().eq('id', id);

    if (error) throw error;

    return NextResponse.json(
      { message: 'Video deleted successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error deleting video:', error);
    return NextResponse.json(
      { error: 'Failed to delete video' },
      { status: 500 }
    );
  }
}