import {
    GET_PRODUCT_LIST, 
    ADD_NEW_PRODUCT,
    DELETE_PRODUCT
} from '../constants/ActionTypes';
import Product from '../components/product/Product';
  
export default function (state = {}, action) {
    //console.log("je passe ici 2", action);
    switch (action.type) {
        case GET_PRODUCT_LIST :
            return { ...state, productList : action.payload };
        case ADD_NEW_PRODUCT :
            const product = action.payload;
            const productList = [...state.productList];
            productList.push(product);
            return {...state, productList : productList };
        case DELETE_PRODUCT :
            return {...state, productList : action.payload};
    }

    return state;
}