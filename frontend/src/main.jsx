import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { store } from './redux/store';
import './index.css';
import App from './App.jsx';
import { getPublicImageUrl } from './utils/assets';

const fallbackPath = new URLSearchParams(window.location.search).get('p');
if (fallbackPath?.startsWith('/') && !fallbackPath.startsWith('//')) {
  const basePath = import.meta.env.BASE_URL.replace(/\/$/, '');
  window.history.replaceState(null, '', `${basePath}${fallbackPath}`);
}

document.documentElement.style.setProperty('--gift-box-image', `url("${getPublicImageUrl('/images/mithai-gift-box.jpg')}")`);
document.documentElement.style.setProperty('--hero-image', `url("${getPublicImageUrl('/images/gulab-jamun.jpg')}")`);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
)
