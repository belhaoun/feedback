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