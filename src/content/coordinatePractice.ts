import type { GridCoordinate } from '../utils/visualLearning';

type CoordinateTask = {
  id: string;
  target: GridCoordinate;
  explanation: string;
} & (
  | { kind: 'read'; options: readonly [GridCoordinate, GridCoordinate, GridCoordinate, GridCoordinate] }
  | { kind: 'place' }
);

// Các điểm giả định dùng để luyện đọc hai trục của lưới tọa độ.
export const COORDINATE_PRACTICE: readonly CoordinateTask[] = [
  {
    id: 'read-northeast',
    kind: 'read',
    target: [60, 30],
    options: [[60, -30], [-60, 30], [60, 30], [30, 60]],
    explanation: 'Đọc ngang sang trục dọc được vĩ độ 30°B. Đọc dọc xuống trục ngang được kinh độ 60°Đ.',
  },
  {
    id: 'read-equator',
    kind: 'read',
    target: [-120, 0],
    options: [[-120, 0], [120, 0], [-120, 30], [0, -60]],
    explanation: 'Điểm A nằm trên Xích đạo nên vĩ độ là 0°. Kinh tuyến qua A mang số 120°T.',
  },
  {
    id: 'read-prime-meridian',
    kind: 'read',
    target: [0, -60],
    options: [[-60, 0], [0, 60], [0, -30], [0, -60]],
    explanation: 'A ở vĩ tuyến 60° về phía nam Xích đạo. A nằm trên kinh tuyến gốc nên kinh độ là 0°.',
  },
  {
    id: 'place-southwest',
    kind: 'place',
    target: [-60, -30],
    explanation: 'Tìm hàng 30°N phía dưới Xích đạo và cột 60°T bên trái kinh tuyến gốc. Giao điểm là vị trí cần đặt.',
  },
  {
    id: 'place-prime-meridian',
    kind: 'place',
    target: [0, 30],
    explanation: 'Đặt điểm ở giao giữa vĩ tuyến 30°B và kinh tuyến gốc 0°.',
  },
  {
    id: 'place-antimeridian',
    kind: 'place',
    target: [180, -30],
    explanation: 'Hai mép của lưới cùng biểu diễn kinh tuyến 180°. Giao với hàng 30°N ở mép nào cũng đúng.',
  },
];
