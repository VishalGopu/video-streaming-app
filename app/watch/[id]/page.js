import { supabase } from '@/lib/supabase';
import VideoPlayer from '@/components/VideoPlayer';
import { notFound } from 'next/navigation';
import Link from 'next/link';

async function getVideo(id) {
  const { data, error } = await supabase
    .from('videos')
    .select('*')
    .eq('id', id)
    .single();

  if (error || !data) {
    return null;
  }

  return data;
}

export default async function WatchPage({ params }) {
  const video = await getVideo(params.id);

  if (!video) {
    notFound();
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link
        href="/"
        className="mb-4 inline-block text-gray-400 hover:text-white transition-colors"
      >
        ← Back to Home
      </Link>
      <VideoPlayer video={video} />
      <div className="mt-6">
        <h1 className="text-3xl font-bold text-white mb-2">{video.title}</h1>
        <p className="text-gray-400">{video.description}</p>
      </div>
    </div>
  );
}
