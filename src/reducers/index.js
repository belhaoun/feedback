import { combineReducers } from 'redux';
import authentication from './authentication';
import productReducer from './productReducer';

const rootReducer = combineReducers({
    auth: authentication,
    productData: productReducer
});

export default rootReducer;
