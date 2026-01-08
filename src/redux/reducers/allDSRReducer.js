import * as types from "../actions/actionTypes";
import initialState from "./initialState";

export default function allDailySalesReportReducer(
  state = initialState.allDSR,
  action
) {
  switch (action.type) {
   
    case types.LOAD_ALL_DAILY_REPORT_SUCCESS:
      return action.payload
    default:
      return state;
  }
}
