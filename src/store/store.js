import { compose, createStore, applyMiddleware } from 'redux';
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';

import logger from 'redux-logger'; // if you want to use redux-logger
// import { loggerMiddleware } from './middleware/logger'; // if you want to use your own logger middleware

import createSagaMiddleware from 'redux-saga';
import { rootSaga } from './root-saga';

import { rootReducer } from './root-reducer';

// Redux persist configuration object
const persistConfig = {
   key: 'root', // means we want to start from the 'root' level
   storage, // variable = key name (same as storage: storage)
   whitelist: ['cart'], // reducer value that we don't want to persist (comes from root reducer)
};

// Saga middleware
const sagaMiddleware = createSagaMiddleware();

const persistedReducer = persistReducer(persistConfig, rootReducer);

//const middleWares = [loggerMiddleware]; // if you want to use your own logger middleware
const middleWares = [
   process.env.NODE_ENV !== 'production' && logger,
   sagaMiddleware,
].filter(Boolean);

// setting up Redux DevTools (in Chrome)
const composedEnhancer =
   (process.env.NODE_ENV !== 'production' &&
      window &&
      window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__) ||
   compose;

const composedEnhancers = composedEnhancer(applyMiddleware(...middleWares));

// if not setting up Redux DevTools, use this:
// const composedEnhancers = compose(applyMiddleware(...middleWares));

// you need a root reducer to generate a store
export const store = createStore(
   persistedReducer,
   undefined,
   composedEnhancers,
);

// After the store has been instantiated with the Saga middleware inside, run the Saga middleware:
sagaMiddleware.run(rootSaga);

export const persistor = persistStore(store);
