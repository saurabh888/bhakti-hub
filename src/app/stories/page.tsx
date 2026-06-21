import { getAllContent } from '@/lib/content';
import ContentCard from '@/components/ContentCard';

const langTabs = [
  { key: 'all', label: 'All' },
  { key: 'en', label: 'English' },
  { key: 'hi', label: 'Hindi' },
  { key: 'mr', label: 'Marathi' },
];

export default function StoriesPage() {
  const stories = getAllContent('stories');

  const grouped = {
    all: stories,
    en: stories.filter((s) => s.meta.language === 'en'),
    hi: stories.filter((s) => s.meta.language === 'hi'),
    mr: stories.filter((s) => s.meta.language === 'mr'),
  };

  return (
    <>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-amber-800 mb-1" style={{ fontFamily: 'var(--font-devanagari), system-ui' }}>
          कहानियाँ
        </h1>
        <p className="text-gray-500">Bedtime stories & Panchatantra tales for children</p>
      </div>

      {langTabs.map(({ key, label }) => {
        const items = grouped[key as keyof typeof grouped];
        if (items.length === 0) return null;
        return (
          <section key={key} className="mb-10">
            <h2 className="text-lg font-semibold text-gray-700 mb-3 pb-1 border-b border-amber-100">
              {label} <span className="text-sm font-normal text-gray-400">({items.length})</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {items.map((item) => (
                <ContentCard key={item.slug} item={item} href={`/stories/${item.slug}`} />
              ))}
            </div>
          </section>
        );
      })}

      {stories.length === 0 && (
        <p className="text-gray-400 text-center py-16">No stories yet. Check back soon!</p>
      )}
    </>
  );
}
