import {
    GET_COMMENT_LIST, 
    ADD_NEW_COMMENT,
    LIKE_COMMENT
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
        case LIKE_COMMENT:
            const updatedComment = action.payload;
            const idComment = updatedComment._id.$oid;
            const commentListToUpdate = [...store.commentList];
            const commentToUpdate = commentListToUpdate.find((c) => c._id.$oid === idComment);
            const index = commentListToUpdate.indexOf(commentToUpdate);
            commentListToUpdate[index] = updatedComment;
            return {...store, commentList : commentListToUpdate };
          }

    return store;
}