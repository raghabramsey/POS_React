import * as types from "../actions/actionTypes";
import initialState from "./initialState";

export default function allDiscountProductDetailReducer(
  state = initialState.allDiscountProductDetail,
  action
) {
  switch (action.type) {
    case types.LOAD_ALL_DISCOUNT_PRODUCT_DETAIL_SUCCESS:
      return action.payload;
      case types.POST_PRODUCT_DETAIL_DISCOUNT_SUCCESS:
      return action.payload;
    default:
      return state;
  }
}
