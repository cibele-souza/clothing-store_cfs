import { CATEGORIES_ACTION_TYPES } from './categories.types';

const CATEGORIES_INITIAL_STATE = {
   categories: [],
   isLoading: false, // we are telling the reducer to track whether or not it is in a loading state for the date it will hold
   // by default, false -> until sth triggers it to be 'true'
   error: null, // track error states (if an error occured in the fetching process)
};

export const categoriesReducer = (
   state = CATEGORIES_INITIAL_STATE,
   action = {},
) => {
   const { type, payload } = action;

   switch (type) {
      case CATEGORIES_ACTION_TYPES.FETCH_CATEGORIES_START:
         return { ...state, isLoading: true };
      case CATEGORIES_ACTION_TYPES.FETCH_CATEGORIES_SUCCESS:
         return { ...state, categories: payload, isLoading: false };
      case CATEGORIES_ACTION_TYPES.FETCH_CATEGORIES_FAILED:
         return { ...state, error: payload, isLoading: false };
      default:
         return state;
   }
};
