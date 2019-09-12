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
    return {
      type: types.ADD_NEW_PRODUCT,
      payload: product
    }
}

export function deleteProduct(id) {
    // this function is gonna call the backend and ask him 
    // to delete the product with this id
    // backend deletes the product and return the new list 
    const newProductList =  [
        {
            _id : {
                $oid : "qwe"
            },
            name : 'Laptop',
            description : 'made in USA'
        
        }
    ];
    return {
        type: types.DELETE_PRODUCT,
        payload: newProductList
    }
}