import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { Provider } from 'react-redux';

import { store } from './store/store.js';

import App from './App.jsx';
import CartProvider from './contexts/cart.provider.jsx';

import './index.css';

createRoot(document.getElementById('root')).render(
   <StrictMode>
      <Provider store={store}>
         <BrowserRouter>
            <CartProvider>
               <App />
            </CartProvider>
         </BrowserRouter>
      </Provider>
   </StrictMode>,
);

// All the components inside the UserProvider tag will be able to access its context
