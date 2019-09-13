import {
    GET_COMMENT_LIST, 
} from '../constants/ActionTypes';
  
export default function (store = {}, action) {
    switch (action.type) {
        case GET_COMMENT_LIST :
            return { ...store, commentList : action.payload };
    }

    return store;
}