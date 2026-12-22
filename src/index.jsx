import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';

import App from './App';
import store from './app/store';
import { GlobalStyle } from './components';
import './i18n';

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <GlobalStyle />
    <App />
  </Provider>
);
