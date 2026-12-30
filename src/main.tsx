// Register the global cascade layers before App imports any feature styles.
import './index.css';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import { initializeMotionPreference } from './utils/motionPreference';

import { inStudentDemo } from './features/classroom/localSession';
import { initializeStudy } from './utils/studyStorage';

initializeMotionPreference();
const root = createRoot(document.getElementById('root')!);
const render = () => root.render(<App />);
if (inStudentDemo()) {
  root.render(<p className="ge-route-loading" role="status">Đang mở lớp mẫu…</p>);
  initializeStudy().finally(render);
} else render();
