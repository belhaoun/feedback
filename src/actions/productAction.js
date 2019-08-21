import * as types from '../constants/ActionTypes';

/**
 * get Product List from Backend 
 * i.e get list Product from Data Base
 */ 
export function getProductList() {
    // this List is suposed to be goten Data from Database 
    const productList =  [
        { 
            id : '1111',
            name : 'Television',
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