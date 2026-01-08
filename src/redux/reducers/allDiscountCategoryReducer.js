import * as types from "../actions/actionTypes";
import initialState from "./initialState";

export default function allDiscountCategoryReducer(
  state = initialState.allDiscountCategory,
  action
) {
  switch (action.type) {
    case types.POST_DISCOUNT_CATEGORY_SUCCESS:
      return action.payload;
    case types.LOAD_ALL_DISCOUNT_CATEGORY_SUCCESS:
      return action.payload;
    default:
      return state;
  }
}
