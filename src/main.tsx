import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AdminAuthProvider } from './context/AdminAuthContext';
import App from './App';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <AdminAuthProvider>
        <App />
        <Toaster
          position="top-center"
          toastOptions={{
            className: 'text-sm font-medium',
          }}
        />
      </AdminAuthProvider>
    </BrowserRouter>
  </StrictMode>
);
