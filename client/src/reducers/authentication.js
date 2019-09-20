import {
  AUTH_USER,
  UNAUTH_USER,
  AUTH_ERROR
} from '../constants/ActionTypes';

export default function (state = {}, action) {
  switch (action.type) {
    case AUTH_USER:
      return { ...state, authenticated: true, user: action.payload, error: null};
    case UNAUTH_USER:
      return { ...state, authenticated: false, user: null, error: null };
    case AUTH_ERROR:
      return { ...state, authenticated: false, user: null, error: "Error authenticated"};
  }

  return state;
}