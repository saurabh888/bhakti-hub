import { getAllContent } from '@/lib/content';
import ContentCard from '@/components/ContentCard';
import type { ContentItem } from '@/lib/types';

const deityLabels: Record<string, string> = {
  hanuman: 'हनुमान (Hanuman)',
  ram: 'राम (Ram)',
  shivji: 'शिवजी (Shiva)',
  parvati: 'पार्वती (Parvati)',
  devi: 'देवी (Devi)',
  none: 'Other',
};

export default function AartisPage() {
  const aartis = getAllContent('aartis');

  const byDeity: Record<string, ContentItem[]> = {};
  for (const item of aartis) {
    const deity = item.meta.deity || 'none';
    if (!byDeity[deity]) byDeity[deity] = [];
    byDeity[deity].push(item);
  }

  return (
    <>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-amber-800 mb-1" style={{ fontFamily: 'var(--font-devanagari), system-ui' }}>
          आरती
        </h1>
        <p className="text-gray-500">Worship songs and hymns organized by deity</p>
      </div>

      {Object.entries(byDeity).map(([deity, items]) => (
        <section key={deity} className="mb-10">
          <h2 className="text-xl font-bold text-amber-700 mb-3 pb-1 border-b border-amber-200" style={{ fontFamily: 'var(--font-devanagari), system-ui' }}>
            {deityLabels[deity] ?? deity}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {items.map((item) => (
              <ContentCard key={item.slug} item={item} href={`/aartis/${item.slug}`} />
            ))}
          </div>
        </section>
      ))}

      {aartis.length === 0 && (
        <p className="text-gray-400 text-center py-16">No aartis yet. Check back soon!</p>
      )}
    </>
  );
}
