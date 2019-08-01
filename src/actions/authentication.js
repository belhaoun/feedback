import * as types from '../constants/ActionTypes';
import { API_URL } from '../config';
import axios from 'axios';
import history from '../history';
/**
 * Error helper
 */
export function authError(CONST, error) {
  return {
    type: CONST,
    payload: error,
  };
}


export function signIn(props) {
  const { email, password } = props;
  return function (dispatch) {
    const user = { email, password };
    localStorage.setItem('user', JSON.stringify(user));
    dispatch({ type: types.AUTH_USER });
    history.push('/');
    // return axios.post(`${API_URL}/signin`, { email, password })
    //   .then(response => {
    //     localStorage.setItem('user', JSON.stringify(response.data));
    //     dispatch({ type: types.AUTH_USER });
    //     history.push('/');
    //   })
    //   .catch(() => dispatch(authError(types.SIGNIN_FAILURE, "Email or password isn't right")));
  }
}

export function signout() {
  return function (dispatch) {
    localStorage.removeItem('user');
    dispatch({ type: types.UNAUTH_USER });
    history.push('/');
  }
}