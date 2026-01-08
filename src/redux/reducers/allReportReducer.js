import * as types from '../actions/actionTypes';
import initialState from './initialState';

export default function allReportReducer(
    state = initialState.allReport, action
){
    switch(action.type){
        case types.LOAD_ALL_DAILY_SALES_REPORT_SUCCESS:
            return action.payload;
        
        default:
            return state;
    }
}