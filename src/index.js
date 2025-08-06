import React from 'react';
import ReactDOM from 'react-dom/client';
import '@fontsource/inter/400.css';       // Regular
import '@fontsource/inter/500.css';       // Medium
import '@fontsource/inter/600.css';       // Semi-bold
import '@fontsource/lexend/600.css';      // Semi-bold headlines
import '@fontsource/lexend/700.css';
import './index.css';
import App from './App';
import { AuthProvider } from './context/AuthContext';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </React.StrictMode>
);