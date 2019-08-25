import {
    GET_PRODUCT_LIST,
} from '../constants/ActionTypes';
  
export default function (state = {}, action) {
    //console.log("je passe ici 2", action);
    switch (action.type) {
        case GET_PRODUCT_LIST :
            return { ...state, productList : action.payload };

    }

    return state;
}