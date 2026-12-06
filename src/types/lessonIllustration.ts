/** A curated, inline figure that supports the knowledge in one textbook section. */
export interface LessonIllustration {
  id: string;
  title: string;
  src: string;
  alt: string;
  caption: string;
  observation?: string;
  kind: 'photo' | 'diagram' | 'generated' | 'map';
  reviewStatus: 'in_review';
  width: number;
  height: number;
  credit: {
    author: string;
    label: string;
    url: string;
    license: string;
    licenseUrl: string;
    changes?: string;
  };
  scientificNote?: string;
  mapMeta?: {
    projection: string;
    dataAsOf: string;
    scope: string;
    adminLevel: 'none' | 'province';
    sources: {title: string; url: string}[];
    unitCodes?: string[];
    islandInsets?: {parentCode: string; components: number}[];
    administrativeReference?: {
      asOf: string;
      unitCount: number;
      provinceCount: number;
      cityCount: number;
      units: {code: string; name: string; previousNames: string[]}[];
    };
  };
}
