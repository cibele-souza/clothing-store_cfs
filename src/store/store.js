import { configureStore } from '@reduxjs/toolkit';

import { rootReducer } from './root-reducer';

import { persistStore, persistReducer } from 'redux-persist';

import logger from 'redux-logger';
// // import { loggerMiddleware } from './middleware/logger'; // if you want to use your own logger middleware

import storage from 'redux-persist/lib/storage';

// Redux persist configuration object
const persistConfig = {
   key: 'root', // means we want to start from the 'root' level
   storage, // variable = key name (same as storage: storage)
   blacklist: ['user'], // reducer value that we don't want to persist (comes from root reducer)
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

// const middleWares = [loggerMiddleware]; // if you want to use your own logger middleware
const middleWares = [
   import.meta.env.NODE_ENV !== 'production' && logger,
].filter(Boolean);

// // if not setting up Redux DevTools, use this:
// // const composedEnhancers = compose(applyMiddleware(...middleWares));

// // you need a root reducer to generate a store
export const store = configureStore({
   reducer: persistedReducer, // use if instead of rootReducer to use Redux-Persist
   // to disable the default serializedCheck middleware:
   middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
         serializableCheck: {
            ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
            // disable these actions to prevent Redux Toolkit from warning about
            // non-serializable values that redux-persist uses
         },
      }).concat(middleWares),
});

export const persistor = persistStore(store);
