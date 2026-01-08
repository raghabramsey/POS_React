import * as types from "../actions/actionTypes";
import initialState from "./initialState";

export default function allAdminSalesReducer(
  state = initialState.allSales,
  action
) {
  switch (action.type) {
    case types.LOAD_ALL_ADMIN_SALES_SUCCESS:
      return action.payload;
 
    default:
      return state;
  }
}
