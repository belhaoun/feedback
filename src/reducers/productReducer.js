import {
    GET_PRODUCT_LIST,
} from '../constants/ActionTypes';
  
export default function (state = {}, action) {
    switch (action.type) {
        case GET_PRODUCT_LIST :
            return { ...state, productList : action.payload };
    }

    return state;
}