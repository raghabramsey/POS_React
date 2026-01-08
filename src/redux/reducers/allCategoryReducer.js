import * as types from '../actions/actionTypes';
import initialState from './initialState';

export default function allCategoryReducer(
    state = initialState.allCategory, action
){
    switch(action.type){
        case types.LOAD_ALL_CATEGORY_SUCCESS:
            return action.payload;
        case types.POST_CATEGORY_SUCCESS:
                return action.payload;
        default:
            return state;
    }
}