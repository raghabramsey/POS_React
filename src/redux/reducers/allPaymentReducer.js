import * as types from '../actions/actionTypes';
import initialState from './initialState';

export default function allPaymentMethodReducer(
    state = initialState.allPaymentMethod, action
){
    switch(action.type){
        case types.LOAD_ALL_PAYMENT_METHOD_SUCCESS:
            return action.payload;
        default:
            return state;
    }
}