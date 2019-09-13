import { combineReducers } from 'redux';
import authentication from './authentication';
import productReducer from './productReducer';
import commentReducer from './commentReducer';

const rootReducer = combineReducers({
    auth: authentication,
    productData: productReducer,
    commentData: commentReducer
});

export default rootReducer;
