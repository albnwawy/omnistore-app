import './index.css';
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

/**
 * Polyfill process for browser compatibility.
 * This ensures that libraries expecting process.env (like the Gemini SDK) 
 * function correctly in a Vite/client-side environment.
 */
if (typeof window !== 'undefined') {
  (window as any).process = (window as any).process || { env: {} };
  
  const meta = import.meta as any;
  if (meta.env) {
    Object.assign((window as any).process.env, {
      ...meta.env,
      API_KEY: meta.env.VITE_API_KEY || (window as any).process.env.API_KEY
    });
  }
}

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);