import * as types from "../actions/actionTypes";
import initialState from "./initialState";

export default function allUserReducer(
    state = initialState.allUsers,
    action
){
    switch(action.type){
        case types.LOAD_ALL_USER_SUCCESS:
            return action.payload;
        case types.POST_USER_SUCCESS:
            return action.payload;
        default: 
            return state;
    }
}