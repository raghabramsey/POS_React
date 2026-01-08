import * as types from "../actions/actionTypes";
import initialState from "./initialState";

export default function allDiscountReducer(
  state = initialState.allDiscount,
  action
) {
  switch (action.type) {
    case types.POST_DISCOUNT_SUCCESS:
      return action.payload;
    case types.LOAD_DISCOUNT_PERCENT_SUCCESS:
        return action.payload;
    default:
      return state;
  }
}
