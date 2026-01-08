import { compose, createStore, applyMiddleware } from 'redux';
// import logger from 'redux-logger';

import { rootReducer } from './root-reducer';

const loggerMiddleware = (store) => (next) => (action) => {
   if (!action.type) {
      return next(action);
   }

   // log the previous state:
   console.log('type: ', action.type);
   console.log('payload:', action.payload);
   console.log('current state: ', store.getState()); // getState gives us back the value of the state right now

   // log the next state: to have that from the store, we have to call next (so the store will get the new state once it's run
   // through all of the reducers with the action -> we pass the action along
   next(action);
   // by calling next, action will pass and continue on the code flow (synchronous) and just then, the code below will run:
   console.log('next state: ', store.getState());
};

const middleWares = [loggerMiddleware];

const composedEnhancers = compose(applyMiddleware(...middleWares));

// you need a root reducer to generate a store
export const store = createStore(rootReducer, undefined, composedEnhancers);
