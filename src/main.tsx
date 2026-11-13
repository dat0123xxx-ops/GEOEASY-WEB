import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { initializeMotionPreference } from './utils/motionPreference';

initializeMotionPreference();
createRoot(document.getElementById('root')!).render(<App />);
