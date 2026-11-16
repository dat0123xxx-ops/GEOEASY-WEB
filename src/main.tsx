// Register the global cascade layers before App imports any feature styles.
import './index.css';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import { initializeMotionPreference } from './utils/motionPreference';

initializeMotionPreference();
createRoot(document.getElementById('root')!).render(<App />);
