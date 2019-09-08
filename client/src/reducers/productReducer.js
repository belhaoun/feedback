import {
    GET_PRODUCT_LIST, 
    ADD_NEW_PRODUCT,
    DELETE_PRODUCT,
    GET_PRODUCT
} from '../constants/ActionTypes';
  
export default function (store = {}, action) {
    switch (action.type) {
        case GET_PRODUCT_LIST :
            return { ...store, productList : action.payload };
        case ADD_NEW_PRODUCT :
            const product = action.payload;
            const productList = [...store.productList];
            productList.push(product);
            return {...store, productList : productList };
        case DELETE_PRODUCT :
            return {...store, productList : action.payload};
        case GET_PRODUCT :
            return {...store, product : action.payload};

    }

    return store;
}