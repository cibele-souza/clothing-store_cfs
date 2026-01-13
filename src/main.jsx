// import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';

import {
   store,
   // persistor
} from './store/store.js';

import App from './App.jsx';

import './index.css';

createRoot(document.getElementById('root')).render(
   // <StrictMode>
   <Provider store={store}>
      {/* <PersistGate persistor={persistor}> */}
      <BrowserRouter>
         <App />
      </BrowserRouter>
      {/* </PersistGate> */}
   </Provider>,
   // </StrictMode>,
);
