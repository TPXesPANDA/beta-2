import { useEffect } from 'react';
import html2canvas from 'html2canvas';
import './styles.css';
import markup from './legacy/markup.html?raw';
import appJs from './legacy/app.js?raw';
import dashJs from './legacy/dash.js?raw';
import { startCloud } from './cloud.js';

let started = false;

// Runs a script as a classic script so its top-level names are shared, exactly as before.
function run(code) {
  const el = document.createElement('script');
  el.textContent = code;
  document.body.appendChild(el);
}

export default function App() {
  useEffect(() => {
    if (started) return;
    started = true;
    window.html2canvas = html2canvas; // used by the PNG export
    run(appJs);   // poster editor, themes, tournaments
    run(dashJs);  // dashboard view
    startCloud(); // Supabase login, sync, admin panel
  }, []);

  // display: contents keeps the layout identical to the original page
  return <div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: markup }} />;
}
