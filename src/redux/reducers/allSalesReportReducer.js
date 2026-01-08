import * as types from "../actions/actionTypes";
import initialState from "./initialState";

export default function allSalesReportReducer(
  state = initialState.allSalesReport,
  action
) {
  switch (action.type) {
    case types.LOAD_ALL_SALES_REPORT_SUCCESS:
      return action.payload;
 
    default:
      return state;
  }
}
