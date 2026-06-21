export interface ContentMeta {
  title: string;
  title_native: string;
  type: 'bhajan' | 'aarti' | 'story';
  deity: 'hanuman' | 'ram' | 'shivji' | 'parvati' | 'devi' | 'none';
  language: 'hi' | 'en' | 'mr' | 'sa';
  language_code: string;
  tags: string[];
  youtube_video_id: string;
  transliteration: string;
  age_group: '' | '3-6' | '6-10' | '10+';
}

export interface ContentItem {
  meta: ContentMeta;
  slug: string;
  content: string;
}
