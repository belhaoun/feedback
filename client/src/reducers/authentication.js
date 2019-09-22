import {
  AUTH_USER,
  UNAUTH_USER,
  AUTH_ERROR,
  AUTH_SIGNUP,
  AUTH_SIGNUP_ERROR
} from '../constants/ActionTypes';

const defaultState = {};
const user = localStorage.getItem("user");
if (user) {
  defaultState.user = JSON.parse(user);
  defaultState.authenticated = true;
} 
export default function (state = defaultState, action) {
  switch (action.type) {
    case AUTH_USER:
      return { ...state, authenticated: true, user: action.payload, error: null};
    case AUTH_SIGNUP:
      return { ...state, authenticated: true, user: action.payload, error: null};
    case UNAUTH_USER:
      return { ...state, authenticated: false, user: null, error: null };
    case AUTH_ERROR:
      return { ...state, authenticated: false, user: null, error: "Error authenticated"};
    case AUTH_SIGNUP_ERROR:
      return { ...state, authenticated: false, user: null, error: "Error Sign Up"};
  }

  return state;
}