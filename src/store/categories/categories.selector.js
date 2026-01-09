// Implementing Reselect Library

import { createSelector } from 'reselect';

// Create an input selector
const selectCategoryReducer = (state) => {
   console.log('memoized selector 1 fired');
   return state.categories;
};
// we just get the "categories slice" of the store

// Create the memoized selector
export const selectCategories = createSelector(
   [selectCategoryReducer],
   (categoriesSlice) => {
      console.log('memoized selector 2 fired');
      return categoriesSlice.categories;
   },
);
// the only time this memoized selector will re-run (categoriesSlice) => categoriesSlice.categories
// is if the input selector changes (i.e, if the state.categories changes)

// Memoize the selectCategoriesMap selector as well
// Means: as long as the categories array does not change, do not re-run the method (2nd argument)
// just give back the previously calculated value
export const selectCategoriesMap = createSelector(
   [selectCategories],
   (categories) =>
      categories.reduce((acc, category) => {
         console.log('memoized selector 3 fired');
         const { title, items } = category;
         acc[title.toLowerCase()] = items;
         return acc;
      }, {}),
);
