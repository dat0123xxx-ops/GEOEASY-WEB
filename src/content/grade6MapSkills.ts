export type MapPoint = readonly [x: number, y: number];
export const MAP_DIRECTIONS = ['Bắc', 'Đông Bắc', 'Đông', 'Đông Nam', 'Nam', 'Tây Nam', 'Tây', 'Tây Bắc'] as const;
export type MapDirection = (typeof MAP_DIRECTIONS)[number];

export function mapDirection(from: MapPoint, to: MapPoint, northAngle: number): MapDirection | null {
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  if (dx === 0 && dy === 0) return null;
  const angleFromPageTop = Math.atan2(dx, -dy) * 180 / Math.PI;
  const sector = Math.round((angleFromPageTop - northAngle) / 45);
  return MAP_DIRECTIONS[((sector % 8) + 8) % 8];
}

type DirectionExercise = {
  label: string;
  northAngle: number;
  start: MapPoint;
  end: MapPoint;
  description: string;
  options: readonly MapDirection[];
  explanation: string;
};

export const DIRECTION_EXERCISES: readonly DirectionExercise[] = [
  {
    label: 'Bắc hướng lên',
    northAngle: 0,
    start: [175, 177],
    end: [302, 50],
    description: 'Mũi tên Bắc chỉ lên trên. B nằm chếch lên trên và sang phải A.',
    options: ['Bắc', 'Đông Bắc', 'Đông', 'Tây Nam'],
    explanation: 'Khi Bắc ở phía trên, từ A đi lên và sang phải là đi về Đông Bắc.',
  },
  {
    label: 'Bắc hướng phải',
    northAngle: 90,
    start: [230, 65],
    end: [230, 187],
    description: 'Mũi tên Bắc chỉ sang phải trang. B nằm ngay dưới A.',
    options: ['Tây', 'Nam', 'Đông', 'Bắc'],
    explanation: 'Quay từ hướng Bắc theo chiều kim đồng hồ một góc vuông sẽ tới hướng Đông. Trên hình, hướng đó chỉ xuống dưới từ A đến B.',
  },
  {
    label: 'Bắc hướng xuống',
    northAngle: 180,
    start: [245, 185],
    end: [245, 63],
    description: 'Mũi tên Bắc chỉ xuống dưới trang. B nằm ngay trên A.',
    options: ['Bắc', 'Đông', 'Tây', 'Nam'],
    explanation: 'Nam đối diện với Bắc. Khi Bắc chỉ xuống dưới trang, từ A đi lên phía B là đi về Nam.',
  },
];

export const SCALE_EXERCISES = [
  { label: 'Mẫu A', denominator: 50_000, mapCentimetres: 4 },
  { label: 'Mẫu B', denominator: 100_000, mapCentimetres: 3 },
  { label: 'Mẫu C', denominator: 25_000, mapCentimetres: 6 },
] as const;

export function groundDistanceKm(mapCentimetres: number, denominator: number): number {
  return mapCentimetres * denominator / 100_000;
}

export const MAP_SYMBOLS = [
  { id: 'school', title: 'Trường học', type: 'Điểm', note: 'Ô vuông đánh dấu vị trí trường học.' },
  { id: 'library', title: 'Thư viện', type: 'Điểm', note: 'Hình tròn đánh dấu vị trí thư viện.' },
  { id: 'road', title: 'Đường đi', type: 'Đường', note: 'Nét nối thể hiện các tuyến đường giữa những địa điểm.' },
  { id: 'river', title: 'Sông', type: 'Đường', note: 'Nét xanh uốn cong cho biết dòng sông chạy qua khu vực nào.' },
  { id: 'garden', title: 'Vườn cây', type: 'Diện tích', note: 'Mảng màu xanh cho biết phạm vi vườn cây.' },
] as const;
export type MapSymbolId = (typeof MAP_SYMBOLS)[number]['id'];

export const MAP_ROUTES = [
  {
    id: 'A', kilometres: 1.2, paved: false,
    description: 'Có đoạn đường đất.',
    points: '89,194 192,165 292,107 416,65',
  },
  {
    id: 'B', kilometres: 1.7, paved: true,
    description: 'Đường lát suốt tuyến.',
    points: '89,194 138,222 416,222 416,65',
  },
] as const;

export function bestMapRoute(pavedOnly: boolean) {
  return MAP_ROUTES.filter(route => !pavedOnly || route.paved)
    .reduce((shorter, route) => route.kilometres < shorter.kilometres ? route : shorter);
}

export const MEMORY_PLACES = {
  school: { label: 'Cổng trường', position: [77, 188] },
  tree: { label: 'Cây đa', position: [253, 188] },
  culture: { label: 'Nhà văn hóa', position: [253, 67] },
  library: { label: 'Thư viện', position: [448, 67] },
} as const;

export const MEMORY_ROUTE = [
  { from: 'school', to: 'tree' },
  { from: 'tree', to: 'culture' },
  { from: 'culture', to: 'library' },
] as const;

export function recallRouteResults(answers: readonly { place: string; direction: string }[]) {
  return MEMORY_ROUTE.map((leg, index) => ({
    place: answers[index]?.place === leg.to,
    direction: answers[index]?.direction === mapDirection(MEMORY_PLACES[leg.from].position, MEMORY_PLACES[leg.to].position, 0),
  }));
}
