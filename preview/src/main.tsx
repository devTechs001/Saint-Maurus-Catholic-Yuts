import '@fontsource-variable/plus-jakarta-sans';
import '@fontsource-variable/lora';
import '@fontsource-variable/lora/wght-italic.css';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, HashRouter } from 'react-router-dom';
import { App } from './App';

// Pages has no server-side SPA fallback; hash routes stay within the static entry point.
const Router = import.meta.env.VITE_STATIC_SITE === 'true' ? HashRouter : BrowserRouter;
createRoot(document.getElementById('root')!).render(<Router><App/></Router>);
