export const APP_CONFIG = {
  name: 'GEOEASY',
  fullName: 'GEOEASY - Nền tảng học Địa lí trực quan',
  slogan: 'Khám phá thế giới theo cách của bạn',
  subtitle: 'Học Địa lí trực quan, tương tác và dễ hiểu',
  curriculum: 'Kết nối tri thức với cuộc sống',
  targetGrades: [6, 7, 8, 9, 10, 11, 12] as const,
  levels: ['thcs', 'thpt'] as const,
  version: '3.0.0-phase3',
  phase: 3,
} as const;

export const APP_ROUTES = {
  home: '/',
  thcs: '/cap-hoc/thcs',
  thpt: '/cap-hoc/thpt',
  grade: (grade: number) => `/lop/${grade}`,
  earth3D: '/trai-dat-3d',
  threeD: '/thu-vien-3d',
  atlas: '/atlat',
  notFound: '/404',
} as const;
