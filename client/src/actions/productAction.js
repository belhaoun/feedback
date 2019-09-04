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

export function deleteProduct(id) {
    // this function is gonna call the backend and ask him 
    // to delete the product with this id
    // backend deletes the product and return the new list 
    const newProductList =  [
        {
            id : '1112',
            name : 'Laptop',
            description : 'made in USA'
        
        }
    ];
    return {
        type: types.DELETE_PRODUCT,
        payload: newProductList
    }
}