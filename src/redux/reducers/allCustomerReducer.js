import * as types from "../actions/actionTypes";
import initialState from "./initialState";

export default function allCustomerReducer(
  state = initialState.allCustomer,
  action
) {
  switch (action.type) {
    case types.LOAD_ALL_CUSTOMER_SUCCESS:
      return action.payload;
    case types.LOAD_CUSTOMER_PAGE_SUCCESS:
      return action.payload;
    case types.POST_CUSTOMER_SUCCESS:
      return action.payload;
    case types.DELETE_CUSTOMER_SUCCESS:
      return state
        ? state.filter((item) => item.CustomerId !== action.payload)
        : state;
    default:
      return state;
  }
}
