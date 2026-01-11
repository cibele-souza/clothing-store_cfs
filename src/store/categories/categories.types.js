export const CATEGORIES_ACTION_TYPES = {
   FETCH_CATEGORIES_START: 'categories/FETCH_CATEGORIES_START',
   FETCH_CATEGORIES_SUCCESS: 'categories/FETCH_CATEGORIES_SUCCESS',
   FETCH_CATEGORIES_FAILED: 'categories/FETCH_CATEGORIES_FAILED',
   // depending on what happened in the fetching process, we will determine whether or not
   // we want to store the date or store an error state
};
