import * as types from '../actions/actionTypes';
import initialState from './initialState';

export default function postProductDetailReducer(
    state= initialState.productDetailId, action
){
    switch(action.type){
        case types.POST_PRODUCT_DETAIL_SUCCESS:
            return action.payload;
        default:
            return state;
    }
}