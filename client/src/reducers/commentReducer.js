import {
    GET_COMMENT_LIST, 
    ADD_NEW_COMMENT
} from '../constants/ActionTypes';
  
export default function (store = {}, action) {
    switch (action.type) {
        case GET_COMMENT_LIST :
            return { ...store, commentList : action.payload };
        case ADD_NEW_COMMENT :
            const comment = action.payload;
            const commentList = [...store.commentList];
            commentList.push(comment);
            return {...store, commentList : commentList };
    }

    return store;
}