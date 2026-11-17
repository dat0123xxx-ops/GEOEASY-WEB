import type { GradeNumber } from '../../types';

/** UI artwork, informed by the catalog; these are not lesson maps or datasets. */
export type PosterArtworkTopic =
  | 'earth' | 'continents' | 'vietnam-nature' | 'vietnam-economy'
  | 'geography-systems' | 'world-connections' | 'vietnam-regions' | 'review' | 'atlas';

export const GRADE_POSTER_THEMES: Record<GradeNumber, { topic: PosterArtworkTopic; subtitle: string }> = {
  6: { topic: 'earth', subtitle: 'Trái Đất & thiên nhiên' },
  7: { topic: 'continents', subtitle: 'Khám phá các châu lục' },
  8: { topic: 'vietnam-nature', subtitle: 'Thiên nhiên Việt Nam' },
  9: { topic: 'vietnam-economy', subtitle: 'Dân cư & kinh tế Việt Nam' },
  10: { topic: 'geography-systems', subtitle: 'Tự nhiên & kinh tế–xã hội' },
  11: { topic: 'world-connections', subtitle: 'Các nền kinh tế & khu vực' },
  12: { topic: 'vietnam-regions', subtitle: 'Việt Nam & các vùng kinh tế' },
};
