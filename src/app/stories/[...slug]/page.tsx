import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getAllContent, getContentBySlug } from '@/lib/content';
import AudioPlayer from '@/components/AudioPlayer';
import LikeButton from '@/components/LikeButton';
import YouTubeEmbed from '@/components/YouTubeEmbed';

const languageLabels: Record<string, string> = {
  hi: 'हिन्दी',
  en: 'English',
  mr: 'मराठी',
  sa: 'Sanskrit',
};

export async function generateStaticParams() {
  const items = getAllContent('stories');
  return items.map((item) => ({
    slug: item.slug.split('/'),
  }));
}

interface Props {
  params: Promise<{ slug: string[] }>;
}

export default async function StoryDetailPage({ params }: Props) {
  const { slug } = await params;
  const slugStr = slug.join('/');
  const item = getContentBySlug('stories', slugStr);

  if (!item) notFound();

  const { meta, content } = item;

  return (
    <article className="max-w-2xl mx-auto">
      {/* Back + Like row */}
      <div className="flex items-center justify-between mb-6">
        <Link href="/stories" className="text-sm text-amber-700 hover:text-amber-900 flex items-center gap-1">
          ← Stories
        </Link>
        <LikeButton contentSlug={slugStr} />
      </div>

      {/* Header */}
      <header className="mb-6">
        <h1
          className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight mb-1"
          style={{ fontFamily: 'var(--font-devanagari), system-ui' }}
        >
          {meta.title_native}
        </h1>
        <p className="text-lg text-gray-500">{meta.title}</p>

        <div className="flex flex-wrap gap-2 mt-3">
          {meta.language && (
            <span className="text-xs px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-medium">
              {languageLabels[meta.language] ?? meta.language}
            </span>
          )}
          {meta.age_group && (
            <span className="text-xs px-2 py-0.5 rounded-full bg-green-100 text-green-800 font-medium">
              Age {meta.age_group}
            </span>
          )}
        </div>
      </header>

      {/* Audio player */}
      <div className="mb-8">
        <AudioPlayer textToRead={content} languageCode={meta.language_code} />
      </div>

      {/* Story content */}
      <div className="prose prose-amber max-w-none text-gray-800 leading-relaxed whitespace-pre-line">
        {content}
      </div>

      {/* YouTube embed */}
      {meta.youtube_video_id && (
        <div className="mt-10">
          <YouTubeEmbed videoId={meta.youtube_video_id} title={meta.title} />
        </div>
      )}
    </article>
  );
}
