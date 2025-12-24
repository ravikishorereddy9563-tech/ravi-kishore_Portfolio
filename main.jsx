import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'

// ✅ Import ALL CSS files here (only once)
import "./styles/global.css";
import "./styles/navbar.css";
import "./styles/hero.css";
import "./styles/section.css";
import "./styles/cards.css";
import "./styles/footer.css";
import "./styles/dark.css";

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
