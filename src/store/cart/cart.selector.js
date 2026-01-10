import { createSelector } from 'reselect';

// get the cart slice that is governed by the slice of the reducer:
const selectCartReducer = (state) => state.cart;

// IS CART OPEN
// get the isCartOpen status off this slice of our state:
export const selectIsCartOpen = createSelector(
   [selectCartReducer],
   (cart) => cart.isCartOpen,
);

// CART ITEMS
// get the actual cart items off this slice of our state:
export const selectCartItems = createSelector(
   [selectCartReducer],
   (cart) => cart.cartItems,
);

// put the logic of newCartCount and newCartTotal into our new selectors logic:
export const selectCartCount = createSelector([selectCartItems], (cartItems) =>
   cartItems.reduce((total, cartItem) => total + cartItem.quantity, 0),
);

export const selectCartTotal = createSelector([selectCartItems], (cartItems) =>
   cartItems.reduce(
      (total, cartItem) => total + cartItem.quantity * cartItem.price,
      0,
   ),
);
