import * as types from "../actions/actionTypes";
import initialState from "./initialState";

export default function allUserRolesReducer(
    state = initialState.allUserRoles,
    action
){
    switch(action.type){
        case types.LOAD_ALL_USER_ROLES_SUCCESS:
            return action.payload;
       
        default: 
            return state;
    }
}