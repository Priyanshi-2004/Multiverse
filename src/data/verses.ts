import { VERSES as GENERATED_VERSES, STATS as GENERATED_STATS } from './generatedVerses';
import { VERSES as MANUAL_VERSES, STATS as MANUAL_STATS } from './manualVerses';

export type Verse = {
  name: string;
  icon: string;
  description: string;
  hue: string;
  team: { name: string; role: 'Beginner' | 'Intermediate' | 'Advanced'; project: string }[];
};

export const VERSES: Verse[] = ((GENERATED_VERSES as any) && (GENERATED_VERSES as any).length > 0) ? (GENERATED_VERSES as any) : (MANUAL_VERSES as any);

export const STATS = ((GENERATED_VERSES as any) && (GENERATED_VERSES as any).length > 0) ? GENERATED_STATS : MANUAL_STATS;
