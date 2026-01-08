import * as types from '../actions/actionTypes';
import initialState from './initialState';

export default function authReducer(
    state = initialState.authKey, action
){
    switch(action.type){
        case types.POST_AUTH_SUCCESS:
                return action.payload;
        default:
            return state;
    }
}