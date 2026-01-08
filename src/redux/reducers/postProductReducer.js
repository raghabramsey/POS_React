import * as types from '../actions/actionTypes';
import initialState from './initialState';

export default function postProductReducer(
    state= initialState.productId, action
){
    switch(action.type){
        case types.POST_PRODUCT_SUCCESS:
            return action.payload;
        default:
            return state;
    }
}