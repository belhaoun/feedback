import * as types from '../constants/ActionTypes';

/**
 * get Product List from Backend 
 * i.e get list Product from Data Base
 */ 
export function getProductList() {
    // this List is suposed to be goten Data from Database 
    //console.log("je passe par ici 1 ");
    const productList =  [
        { 
            id : '1111',
            name : 'Samsung',
            description : 'made in Germany'
        },
        {
            id : '1112',
            name : 'Laptop',
            description : 'made in USA'
        
        }
    ];
    return {
      type: types.GET_PRODUCT_LIST,
      payload: productList
    }
}

export function addNewProduct(product) {
    return {
      type: types.ADD_NEW_PRODUCT,
      payload: product
    }
}