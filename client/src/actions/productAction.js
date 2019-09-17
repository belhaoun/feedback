import * as types from '../constants/ActionTypes';
import { API_URL } from '../config';
import axios from 'axios';

/**
 * get Product List from Backend 
 * i.e get list Product from Data Base
 */ 
export function getProductList() {
    return function (dispatch) {
        return axios.get(`${API_URL}/products`)
            .then(response => {
                dispatch({
                    type: types.GET_PRODUCT_LIST,
                    payload : response.data
                });
            })   
    }
}

export function searchProduct(text) {
    return function (dispatch) {
        return axios.post(`${API_URL}/searchproduct`,{text : text})
            .then(response => {
                dispatch({
                    type: types.SEARCH_PRODUCT_LIST,
                    payload : response.data
                });
            })   
    }
}

export function getProduct(id) {
    return function (dispatch) {
        return axios.get(`${API_URL}/product/${id}`)
            .then(response => {
                dispatch({
                    type: types.GET_PRODUCT,
                    payload : response.data
                });
            })   
    }
}

export function addNewProduct(product) {
    return function (dispatch) {
        console.log("----------", product);
        return axios.post(`${API_URL}/product`,{product : product})
            .then(response => {
                dispatch({
                    type : types.ADD_NEW_PRODUCT,
                    payload : response.data
                })
            })   
    }
}

export function deleteProduct(id) {
    return function (dispatch) {
        return axios.delete(`${API_URL}/product/${id}`)
            .then(response => {
                dispatch({
                    type: types.GET_PRODUCT_LIST,
                    payload : response.data
                });
            })   
    }
}