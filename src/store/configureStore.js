
import { createStore, combineReducers, compose, applyMiddleware } from 'redux';
import thunk from 'redux-thunk';
import rootReducer from '../reducers';

let composeEnhancers = compose;


const configureStore = (initialeState) => {
  return createStore(
    rootReducer,
    initialeState,
    compose(
      applyMiddleware(thunk)//,
      //window.devToolsExtension ? window.devToolsExtension() : undefined
    )
    // composeEnhancers(applyMiddleware(thunk))
  );
};

export default configureStore;