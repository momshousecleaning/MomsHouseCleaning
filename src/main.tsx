import {StrictMode} from 'react';
import {createRoot, hydrateRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// Built pages already hold their HTML; the dev server starts empty
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
