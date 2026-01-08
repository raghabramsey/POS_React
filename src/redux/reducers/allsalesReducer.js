import * as types from "../actions/actionTypes";
import initialState from "./initialState";

export default function allSalesReducer(
  state = initialState.allSales,
  action
) {
  switch (action.type) {
    case types.LOAD_ALL_SALES_SUCCESS:
      return action.payload;
 
    default:
      return state;
  }
}
