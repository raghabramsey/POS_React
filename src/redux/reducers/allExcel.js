import * as types from "../actions/actionTypes";
import initialState from "./initialState";

export default function allExcel(
    state = initialState.excel,
    action
){
    switch(action.type){
        case types.LOAD_ALL_USER_EXCEL_SUCCESS:
            return action.payload;
        default: 
            return state;
    }
}