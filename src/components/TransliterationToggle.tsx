'use client';

import { useState } from 'react';

interface Props {
  transliteration: string;
}

export default function TransliterationToggle({ transliteration }: Props) {
  const [open, setOpen] = useState(false);

  if (!transliteration) return null;

  return (
    <div className="mt-6">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 text-sm font-medium text-amber-700 hover:text-amber-900 transition-colors"
      >
        <span>{open ? '▼' : '▶'}</span>
        {open ? 'Hide Roman Script' : 'Show Roman Script'}
      </button>
      {open && (
        <div className="mt-3 p-4 rounded-xl bg-amber-50 border border-amber-200 text-sm text-gray-700 leading-relaxed whitespace-pre-line">
          {transliteration}
        </div>
      )}
    </div>
  );
}
