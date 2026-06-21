import Link from 'next/link';
import type { ContentItem } from '@/lib/types';

const languageLabels: Record<string, string> = {
  hi: 'हिन्दी',
  en: 'English',
  mr: 'मराठी',
  sa: 'Sanskrit',
};

const deityLabels: Record<string, string> = {
  hanuman: 'हनुमान',
  ram: 'राम',
  shivji: 'शिवजी',
  parvati: 'पार्वती',
  devi: 'देवी',
  none: '',
};

interface Props {
  item: ContentItem;
  href: string;
}

export default function ContentCard({ item, href }: Props) {
  const { meta } = item;
  return (
    <Link href={href} className="block group">
      <div className="border border-amber-100 rounded-xl p-4 h-full bg-white hover:shadow-md transition-shadow border-l-4 border-l-amber-500">
        <p className="text-xl font-semibold text-gray-800 leading-snug">{meta.title_native}</p>
        <p className="text-sm text-gray-500 mt-1">{meta.title}</p>
        <div className="flex flex-wrap gap-2 mt-3">
          {meta.language && (
            <span className="text-xs px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-medium">
              {languageLabels[meta.language] ?? meta.language}
            </span>
          )}
          {meta.deity && meta.deity !== 'none' && (
            <span className="text-xs px-2 py-0.5 rounded-full bg-orange-100 text-orange-800 font-medium">
              {deityLabels[meta.deity] ?? meta.deity}
            </span>
          )}
          {meta.age_group && (
            <span className="text-xs px-2 py-0.5 rounded-full bg-green-100 text-green-800 font-medium">
              Age {meta.age_group}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
