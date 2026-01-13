import { configureStore } from '@reduxjs/toolkit';

import { rootReducer } from './root-reducer';

// import { compose, createStore, applyMiddleware } from 'redux';
// import { persistStore, persistReducer } from 'redux-persist';

import logger from 'redux-logger';
// // import { loggerMiddleware } from './middleware/logger'; // if you want to use your own logger middleware

// import storage from 'redux-persist/lib/storage';

// // Redux persist configuration object
// const persistConfig = {
//    key: 'root', // means we want to start from the 'root' level
//    storage, // variable = key name (same as storage: storage)
//    blacklist: ['user'], // reducer value that we don't want to persist (comes from root reducer)
// };

// const persistedReducer = persistReducer(persistConfig, rootReducer);

// //const middleWares = [loggerMiddleware]; // if you want to use your own logger middleware
const middleWares = [process.env.NODE_ENV !== 'production' && logger].filter(
   Boolean,
);

// // setting up Redux DevTools (in Chrome)
// const composedEnhancer =
//    (process.env.NODE_ENV !== 'production' &&
//       window &&
//       window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__) ||
//    compose;

// const composedEnhancers = composedEnhancer(applyMiddleware(...middleWares));

// // if not setting up Redux DevTools, use this:
// // const composedEnhancers = compose(applyMiddleware(...middleWares));

// // you need a root reducer to generate a store
export const store = configureStore({
   reducer: rootReducer,
   // to disable the default serializedCheck middleware:
   // middleware: (getDefaultMiddleware) =>
   //    getDefaultMiddleware({
   //       serializableCheck: false,
   //    }).concat(middleWares),
   // to add our middlewares without disabling the default middlewares:
   middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({}).concat(middleWares),
});

// export const persistor = persistStore(store);
