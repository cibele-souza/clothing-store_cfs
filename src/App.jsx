import { useEffect } from 'react';
import { useDispatch } from 'react-redux';

import { Routes, Route } from 'react-router';

import {
   onAuthStateChangedListener,
   createUserDocumentFromAuth,
} from './utils/firebase/firebase.utils';

import Home from './routes/home/home.components';
import Navigation from './routes/navigation/navigation.component';
import Authentication from './routes/authentication/authentication.component';
import Shop from './routes/shop/shop.component';
import Checkout from './routes/checkout/checkout.component';

import { setCurrentUser } from './store/user/user.reducer';

const App = () => {
   const dispatch = useDispatch();

   useEffect(() => {
      const unsubscribe = onAuthStateChangedListener(async (user) => {
         if (user) {
            await createUserDocumentFromAuth(user);
         }
         const pickedUser =
            user &&
            (({ accessToken, email }) => ({ accessToken, email }))(user);
         console.log(setCurrentUser(pickedUser));
         dispatch(setCurrentUser(pickedUser));
      });
      return unsubscribe;
   }, []);
   // We can add [dispatch] to the [] paramether of useEffect to avoing having the ESlint warning
   // But it is misleading because it implies that the effect will rerun every time that
   // this dispatch changes, but, in reality, this dispatch is not going to change
   // -> the effect is only running on initialization in order to set up the listener

   return (
      <Routes>
         <Route path='/' element={<Navigation />}>
            <Route index element={<Home />} />
            <Route path='shop/*' element={<Shop />} />
            <Route path='auth' element={<Authentication />} />
            <Route path='checkout' element={<Checkout />} />
         </Route>
      </Routes>
   );
};

export default App;
