import * as types from '../constants/ActionTypes';
import { API_URL } from '../config';
import axios from 'axios';

export function getCommentList(idProduct) {
    return function (dispatch) {
        return axios.get(`${API_URL}/comments/${idProduct}`)
            .then(response => {
                dispatch({
                    type: types.GET_COMMENT_LIST,
                    payload : response.data
                });
            })   
    }
}

export function addNewComment(comment) {
    return function (dispatch) {
        return axios.post(`${API_URL}/comment`,{comment : comment})
            .then(response => {
                dispatch({
                    type : types.ADD_NEW_COMMENT,
                    payload : response.data
                })
            })   
    }
}

export function likeComment(data) {
  return function (dispatch) {
      return axios.post(`${API_URL}/likecomment`,{ data : data })
          .then(response => {
            dispatch({
              type : types.LIKE_COMMENT,
              payload : response.data
            })
          })   
  }
}

