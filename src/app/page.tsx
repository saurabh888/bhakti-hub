import Link from 'next/link';
import { getAllContent } from '@/lib/content';
import ContentCard from '@/components/ContentCard';

export default function HomePage() {
  const stories = getAllContent('stories');
  const bhajans = getAllContent('bhajans');
  const aartis = getAllContent('aartis');

  const recentItems = [...stories, ...bhajans, ...aartis]
    .slice(0, 6);

  const sections = [
    {
      label: 'Stories',
      labelNative: 'कहानियाँ',
      href: '/stories',
      count: stories.length,
      description: 'Bedtime stories & Panchatantra tales',
      emoji: '📖',
    },
    {
      label: 'Bhajans',
      labelNative: 'भजन',
      href: '/bhajans',
      count: bhajans.length,
      description: 'Devotional songs by deity',
      emoji: '🎵',
    },
    {
      label: 'Aartis',
      labelNative: 'आरती',
      href: '/aartis',
      count: aartis.length,
      description: 'Worship songs & hymns',
      emoji: '🪔',
    },
  ];

  return (
    <>
      {/* Hero */}
      <section
        className="rounded-2xl px-6 py-12 md:py-16 text-center mb-10"
        style={{ background: 'linear-gradient(135deg, #fff9ed 0%, #fef3c7 50%, #fde68a 100%)' }}
      >
        <h1 className="text-4xl md:text-6xl font-bold text-amber-800 mb-3" style={{ fontFamily: 'var(--font-devanagari), system-ui' }}>
          भक्ति Hub
        </h1>
        <p className="text-lg md:text-xl text-amber-700 font-medium mb-1">
          Devotional content for every home
        </p>
        <p className="text-base text-amber-600" style={{ fontFamily: 'var(--font-devanagari), system-ui' }}>
          हर घर की भक्ति की आवाज़
        </p>
      </section>

      {/* Section cards */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
        {sections.map((s) => (
          <Link
            key={s.href}
            href={s.href}
            className="group rounded-xl border border-amber-200 bg-white p-5 hover:shadow-md hover:border-amber-400 transition-all"
          >
            <div className="text-3xl mb-2">{s.emoji}</div>
            <div className="text-2xl font-bold text-amber-700" style={{ fontFamily: 'var(--font-devanagari), system-ui' }}>
              {s.labelNative}
            </div>
            <div className="text-sm font-medium text-gray-600">{s.label}</div>
            <div className="text-xs text-gray-400 mt-1">{s.description}</div>
            <div className="mt-3 text-xs font-semibold text-amber-600">{s.count} item{s.count !== 1 ? 's' : ''}</div>
          </Link>
        ))}
      </section>

      {/* Recently Added */}
      {recentItems.length > 0 && (
        <section>
          <h2 className="text-xl font-bold text-gray-800 mb-4">Recently Added</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {recentItems.map((item) => (
              <ContentCard
                key={item.slug}
                item={item}
                href={`/${item.meta.type === 'story' ? 'stories' : item.meta.type === 'bhajan' ? 'bhajans' : 'aartis'}/${item.slug}`}
              />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
