import './index.css';
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

/**
 * معالجة بيئة المتصفح لمحاكاة process.env
 */
if (typeof window !== 'undefined') {
  (window as any).process = (window as any).process || { env: {} };
  
  try {
    const meta = (import.meta as any);
    if (meta && meta.env) {
      Object.assign((window as any).process.env, {
        ...meta.env,
        API_KEY: meta.env.VITE_API_KEY || (window as any).process.env.API_KEY
      });
    }
  } catch (e) {
    // تجاهل الأخطاء في حال عدم وجود env
  }
}

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("لم يتم العثور على عنصر 'root' في ملف HTML");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);