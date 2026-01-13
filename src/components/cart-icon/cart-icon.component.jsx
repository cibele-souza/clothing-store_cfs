import { useDispatch, useSelector } from 'react-redux';

import {
   selectCartCount,
   selectIsCartOpen,
} from '../../store/cart/cart.selector';
import { setIsCartOpen } from '../../store/cart/cart.reducer';

import shoppingIcon from '../../assets/shopping-bag.svg';

import { ShoppingIcon, CartIconContainer, ItemCount } from './cart-icon.styles';

const CartIcon = () => {
   // const { isCartOpen, setIsCartOpen, cartCount } = useContext(CartContext);
   const dispatch = useDispatch();

   const cartCount = useSelector(selectCartCount);
   const isCartOpen = useSelector(selectIsCartOpen);

   const toggleIsCartOpen = () => dispatch(setIsCartOpen(!isCartOpen));

   return (
      <CartIconContainer onClick={toggleIsCartOpen}>
         <ShoppingIcon src={shoppingIcon} alt='chart logo image' />
         <ItemCount>{cartCount}</ItemCount>
      </CartIconContainer>
   );
};

export default CartIcon;
