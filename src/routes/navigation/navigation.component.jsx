import { Fragment } from 'react';
import { Outlet, Link } from 'react-router';
import { useSelector, useDispatch } from 'react-redux';

import CartIcon from '../../components/cart-icon/cart-icon.component';
import CartDropdown from '../../components/cart-dropdown/cart-dropdown.component';

import { selectCurrentUser } from '../../store/user/user.selector';

import { selectIsCartOpen } from '../../store/cart/cart.selector';
import { signOutStart } from '../../store/user/user.action';

import {
   NavigationContainer,
   NavLinks,
   NavLink,
   LogoContainer,
} from './navigation.styles';
import logo from '../../assets/crown.svg';

const Navigation = () => {
   const dispatch = useDispatch();
   const currentUser = useSelector(selectCurrentUser);
   const isCartOpen = useSelector(selectIsCartOpen);

   const signOutUser = () => dispatch(signOutStart());

   return (
      <Fragment>
         <NavigationContainer>
            <LogoContainer to='/'>
               <img className='logo' src={logo} alt='logo image' />
            </LogoContainer>
            <NavLinks>
               <NavLink to='/shop'>SHOP</NavLink>
               {currentUser ? (
                  <NavLink as='span' onClick={signOutUser}>
                     SIGN OUT
                  </NavLink>
               ) : (
                  <NavLink to='/auth'>SIGN IN</NavLink>
               )}
               <CartIcon />
            </NavLinks>
            {isCartOpen && <CartDropdown />}
         </NavigationContainer>
         <Outlet />
      </Fragment>
   );
};

export default Navigation;

// a component re-renders whenever its state updates or whenever its props changes
