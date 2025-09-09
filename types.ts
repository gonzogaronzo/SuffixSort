export type SuffixType = 's' | 'es';

export interface Word {
  id: number;
  text: string;
  correctSuffix: SuffixType;
}
