import * as types from "../actions/actionTypes";
import initialState from "./initialState";

export default function allCustomerCategoryReducer(
  state = initialState.allCustomerCategory,
  action
) {
  switch (action.type) {
    case types.LOAD_ALL_CUSTOMER_CATEGORY_SUCCESS:
      return action.payload;
    case types.POST_CUSTOMER_CATEGORY_SUCCESS:
      return action.payload;
    case types.DELETE_CUSTOMER_CATEGORY_SUCCESS:
      return state
        ? state.filter((item) => item.CustomerCategoryId !== action.payload)
        : state;
    default:
      return state;
  }
}
