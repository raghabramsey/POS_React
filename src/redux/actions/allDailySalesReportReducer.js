import * as types from "../actions/actionTypes";
import initialState from "./initialState";

export default function allDailySalesReportReducer(
  state = initialState.allDailySalesReport,
  action
) {
  switch (action.type) {
    case types.LOAD_DAILY_SALES_REPORT_SUCCESS:
      return action.payload;
   
    default:
      return state;
  }
}
