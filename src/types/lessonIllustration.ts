/** A curated, inline figure that supports the knowledge in one textbook section. */
export interface LessonIllustration {
  id: string;
  title: string;
  src: string;
  alt: string;
  caption: string;
  observation?: string;
  kind: 'photo' | 'diagram' | 'generated';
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
}
