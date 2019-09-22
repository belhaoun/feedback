import * as types from '../constants/ActionTypes';
import { API_URL } from '../config';
import axios from 'axios';
import history from '../history';


export function signIn(user) {
  return function (dispatch) {
    return axios.post(`${API_URL}/signin`, {user : user})
      .then(response => {
        const userData = response.data;
        localStorage.setItem("user", JSON.stringify(userData));
        dispatch({
          type: types.AUTH_USER,
          payload: userData
        });
        history.push('/');
      })
      .catch(response => {
        dispatch({
          type: types.AUTH_ERROR,
          payload: response.data
        });
      });
  }
}

export function signUp(user) {
  return function (dispatch) {
    return axios.post(`${API_URL}/signup`, {user : user})
      .then(response => {
        const userData = response.data;
        localStorage.setItem("user", JSON.stringify(userData));
        dispatch({
          type: types.AUTH_SIGNUP,
          payload: userData
        });
        history.push('/');
      })
      .catch(response => {
        dispatch({
          type: types.AUTH_SIGNUP_ERROR,
          payload: response.data
        });
      });
  }
}


export function signout() {
  return function (dispatch) {
    localStorage.removeItem('user');
    dispatch({ type: types.UNAUTH_USER });
    history.push('/');
  }
}