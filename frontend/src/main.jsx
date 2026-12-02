import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { store } from './redux/store';
import './index.css';
import App from './App.jsx';

const fallbackPath = new URLSearchParams(window.location.search).get('p');
if (fallbackPath?.startsWith('/') && !fallbackPath.startsWith('//')) {
  const basePath = import.meta.env.BASE_URL.replace(/\/$/, '');
  window.history.replaceState(null, '', `${basePath}${fallbackPath}`);
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
)
