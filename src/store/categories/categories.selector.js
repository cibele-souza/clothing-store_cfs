// Since we modified our firebase.utils.js, we now will use this selector to transform
// the categories array into our categories map
// -> bring here the logic of the code that was in firebase.utils.js

export const selectCategoriesMap = (state) => {
   console.log('selector fired');

   return state.categories.categories.reduce((acc, category) => {
      const { title, items } = category;
      acc[title.toLowerCase()] = items;
      return acc;
   }, {});
};

/* Code before modifying firebase.utils.js
export const selectCategoriesMap = (state) => state.categories.categoriesMap;
*/
