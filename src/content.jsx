import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles.css';

function mount() {
  const container = document.createElement('div');
  container.id = 'chatgpt-plus-helper-root';
  document.body.appendChild(container);

  const shadowHost = document.createElement('div');
  container.appendChild(shadowHost);

  const root = createRoot(shadowHost);
  root.render(<App />);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => setTimeout(mount, 1200));
} else {
  setTimeout(mount, 1200);
}
