export type Lang = 'en' | 'hi';

export type FolderId =
  | 'kids-world'
  | 'hindi-basics'
  | 'english-az'
  | 'numbers-tables'
  | 'maths-game'
  | 'india-symbols'
  | 'body-safety'
  | 'helpers'
  | 'writing-pad'
  | 'world-flags'
  | 'nature-world'
  | 'animals-homes'
  | 'science-weather'
  | 'safety-transport'
  | 'scanner'
  | 'parent'
  | 'copy-cat';

export interface BilingualText {
  en: string;
  hi: string;
}

export interface AutoPlayItem {
  id: string;
  text: string;
  lang?: Lang;
  onSelect?: () => void;
}

export interface FolderMeta {
  id: FolderId;
  title: BilingualText;
  subtitle: BilingualText;
  cover: string;
  accent: string;
  tintBg: string;
  lipColor: string;
}
