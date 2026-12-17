import { createRoot } from 'react-dom/client';
import App from './App.jsx';

// StrictMode is left off on purpose: the editor logic attaches its own DOM listeners once.
createRoot(document.getElementById('root')).render(<App />);
