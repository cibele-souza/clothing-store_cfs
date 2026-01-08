import { useReducer } from 'react';
import CartContext from './cart.context';

import { createAction } from '../utils/reducer/reducer.utils';

const CART_ACTION_TYPES = {
   SET_CART_ITEMS: 'SET_CART_ITEMS',
   SET_IS_CART_OPEN: 'SET_IS_CART_OPEN',
};

const INITIAL_STATE = {
   isCartOpen: false,
   cartItems: [],
   cartCount: 0,
   cartTotal: 0,
};

const cartReducer = (state, action) => {
   const { type, payload } = action;

   switch (type) {
      // whenever cart items get set then update the state with the payload
      // (the payload will contain the shape that we want: cartItems, cartCount, cartTotal -> see declaration of const payload above)
      case CART_ACTION_TYPES.SET_CART_ITEMS:
         return {
            ...state,
            ...payload,
         };
      case CART_ACTION_TYPES.SET_IS_CART_OPEN:
         return {
            ...state,
            isCartOpen: payload,
         };
      default:
         throw new Error(`Unhandled type of ${type} in cartReducer`);
   }
};

// Helper function to add to find inside of my existing array any cart items
// that matchwa the ID of the product I'm trying to add to the cart:
// if YES -> add to the quantity
// if NO -> add product to the cart items array (with quantity = 1)
const addCartItem = (cartItems, productToAdd) => {
   // find if cartItems contains productToAdd
   const existingCartItem = cartItems.find(
      (cartItem) => cartItem.id === productToAdd.id,
   );

   // if found, increment quantity
   if (existingCartItem) {
      return cartItems.map((cartItem) =>
         cartItem.id === productToAdd.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem,
      );
   }

   // return new array with modified cartItems / new cart item
   return [...cartItems, { ...productToAdd, quantity: 1 }];
};

const removeCartItem = (cartItems, cartItemToRemove) => {
   // find the cart item to remove
   const existingCartItem = cartItems.find(
      (cartItem) => cartItem.id === cartItemToRemove.id,
   );

   // check if quantity is equal to 1
   // if YES -> remove the item from the cart
   if (existingCartItem.quantity === 1) {
      return cartItems.filter(
         (cartItem) => cartItem.id !== cartItemToRemove.id,
      );
   }
   // if NO -> decrease the quantity by 1
   return cartItems.map((cartItem) =>
      cartItem.id === cartItemToRemove.id
         ? { ...cartItem, quantity: cartItem.quantity - 1 }
         : cartItem,
   );
};

const clearCartItem = (cartItems, cartItemToClear) =>
   cartItems.filter((cartItem) => cartItem.id !== cartItemToClear.id);

const CartProvider = ({ children }) => {
   const [{ isCartOpen, cartItems, cartCount, cartTotal }, dispatch] =
      useReducer(cartReducer, INITIAL_STATE);

   // function that will allow us to dispatch the appropriate payload, so we can update our reducer with the correct value
   const updateCartItemsReducer = (newCartItems) => {
      /* With this function we want:
      generate newCartCount
      generate newCartTotal

      dispatch new action with payload = {
         newCartItems,
         newCartCount,
         newCartTotal
      }
      */

      // Generate newCartCount
      const newCartCount = newCartItems.reduce(
         (total, cartItem) => total + cartItem.quantity,
         0,
      );

      // Generate newCartTotal
      const newCartTotal = newCartItems.reduce(
         (total, cartItem) => total + cartItem.quantity * cartItem.price,
         0,
      );

      // Dispatch new action with payload
      dispatch(
         createAction(CART_ACTION_TYPES.SET_CART_ITEMS, {
            cartItems: newCartItems,
            cartCount: newCartCount,
            cartTotal: newCartTotal,
         }),
      );
   };

   // to get the newCartItems, we'll use the 3 functions that we already have:
   // addItemToCart, removeItemToCart, clearItemFromCart -> modify them so they define newCartItems (instead of setting it)
   // and then pass it to the reducer updateCartItemsReducer
   const addItemToCart = (productToAdd) => {
      const newCartItems = addCartItem(cartItems, productToAdd);
      updateCartItemsReducer(newCartItems);
   };

   const removeItemToCart = (cartItemToRemove) => {
      const newCartItems = removeCartItem(cartItems, cartItemToRemove);
      updateCartItemsReducer(newCartItems);
   };

   const clearItemFromCart = (cartItemToClear) => {
      const newCartItems = clearCartItem(cartItems, cartItemToClear);
      updateCartItemsReducer(newCartItems);
   };

   const setIsCartOpen = (bool) => {
      dispatch(createAction(CART_ACTION_TYPES.SET_IS_CART_OPEN, bool));
   };

   const value = {
      isCartOpen,
      setIsCartOpen,
      cartItems,
      addItemToCart,
      removeItemToCart,
      clearItemFromCart,
      cartCount,
      cartTotal,
   };

   return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export default CartProvider;
