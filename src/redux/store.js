import {createStore, combineReducers} from 'redux'
import cartReducer from './reducer/reducer.js'

const rootReducer = combineReducers({
    cart: cartReducer
});

const store = createStore(rootReducer);

export default store;