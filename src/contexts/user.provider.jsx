// provider -> is the actual component (functional component)
// On every context that gets built for us, there is a .Provider

import { useEffect, useReducer } from 'react';
import UserContext from './user.context';
import createAction from '../utils/reducer/reducer.utils';

import {
   onAuthStateChangedListener,
   createUserDocumentFromAuth,
} from '../utils/firebase/firebase.utils';

// to keep track of the string values as a constant that we can access (avoid human typing errors)
const USER_ACTION_TYPES = {
   SET_CURRENT_USER: 'SET_CURRENT_USER',
};

// Action: to set the current user, we need to pass the user through the payload
const userReducer = (state, action) => {
   const { type, payload } = action; // destructuring the type and payload parameters

   switch (type) {
      case USER_ACTION_TYPES.SET_CURRENT_USER:
         return {
            ...state, // spread the state properties and updates the ones we define just after (here: currentUser)
            currentUser: payload,
         };
      default:
         throw new Error(`Unhandled type ${type} in userReducer`);
   }
};

const INITIAL_STATE = {
   currentUser: null, // when we initialize our app, there is no currentUser
};

// Parameters: value: holds the actual contextual values
const UserProvider = ({ children }) => {
   const [state, dispatch] = useReducer(userReducer, INITIAL_STATE);
   const { currentUser } = state;

   const setCurrentUser = (user) => {
      dispatch(createAction(USER_ACTION_TYPES.SET_CURRENT_USER, user));
   };

   const value = { currentUser, setCurrentUser };

   useEffect(() => {
      const unsubscribe = onAuthStateChangedListener(async (user) => {
         if (user) {
            await createUserDocumentFromAuth(user);
         }
         setCurrentUser(user); // we'll either get an user (if user signed in) or null (when user signs out)
      });
      return unsubscribe;
   }, []);

   // => this provider is essentially allowing any of its child components to access the values inside of its useState
   // we want to be able to call this setter (setCurrentUser) and get the value anywhere inside of the component
   // tree that is nested within this actual provider value
   return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

export default UserProvider;
