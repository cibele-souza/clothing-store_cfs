import { CATEGORIES_ACTION_TYPES } from './categories.types';

const CATEGORIES_INITIAL_STATE = {
   categories: [],
};

export const categoriesReducer = (
   state = CATEGORIES_INITIAL_STATE,
   action = {},
) => {
   const { type, payload } = action;

   switch (type) {
      case CATEGORIES_ACTION_TYPES.SET_CATEGORIES:
         return {
            ...state,
            categories: payload,
         };
      default:
         return state;
   }
};

/* Code before modifying firebase.utils.js
import { CATEGORIES_ACTION_TYPES } from './categories.types';

const CATEGORIES_INITIAL_STATE = {
   categoriesMap: {},
};

export const categoriesReducer = (
   state = CATEGORIES_INITIAL_STATE,
   action = {},
) => {
   const { type, payload } = action;

   switch (type) {
      case CATEGORIES_ACTION_TYPES.SET_CATEGORIES_MAP:
         return {
            ...state,
            categoriesMap: payload,
         };
      default:
         return state;
   }
};
*/
