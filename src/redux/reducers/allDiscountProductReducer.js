import * as types from "../actions/actionTypes";
import initialState from "./initialState";

export default function allDiscountProductReducer(
  state = initialState.allDiscountProduct,
  action
) {
  switch (action.type) {
    case types.LOAD_ALL_DISCOUNT_PRODUCT_SUCCESS:
      return action.payload;
    case types.POST_PRODUCT_DISCOUNT_SUCCESS:
      return action.payload;
    default:
      return state;
  }
}
