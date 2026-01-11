import { CATEGORIES_ACTION_TYPES } from './categories.types';
import { createAction } from '../../utils/reducer/reducer.utils';
import { getCategoriesAndDocuments } from '../../utils/firebase/firebase.utils';

// Create new actions based on the new action types (Redux-Thunk)

export const fetchCategoriesStart = () =>
   createAction(CATEGORIES_ACTION_TYPES.FETCH_CATEGORIES_START);

export const fetchCategoriesSuccess = (categoriesArray) =>
   createAction(
      CATEGORIES_ACTION_TYPES.FETCH_CATEGORIES_SUCCESS,
      categoriesArray,
   );

export const fetchCategoriesFailed = (error) =>
   createAction(CATEGORIES_ACTION_TYPES.FETCH_CATEGORIES_FAILED, error);

// Create the thunk action (asynchronous)
// Function that returns a function that gets a dispatch
// async -> we want to be able to determine how we are fetching these categories,
// what to do when it succeeds and what to do when it fails
export const fetchCategoriesAsync = () => async (dispatch) => {
   dispatch(fetchCategoriesStart());

   try {
      // bring getCategoriesAndDocuments from shop.component.jsx
      const categoriesArray = await getCategoriesAndDocuments('categories');
      dispatch(fetchCategoriesSuccess(categoriesArray));
   } catch (error) {
      dispatch(fetchCategoriesFailed(error));
   }
};
