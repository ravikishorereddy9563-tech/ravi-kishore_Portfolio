import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// ✅ IMPORT CSS HERE (THIS IS THE KEY)
import './index.css';
import './styles/global.css';
import './styles/navbar.css';
import './styles/hero.css';
import './styles/section.css';
import './styles/cards.css';
import './styles/footer.css';
import './styles/dark.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
