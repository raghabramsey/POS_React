import * as types from "../actions/actionTypes";
import initialState from "./initialState";

export default function SelectedDiscountCategoryReducer(
  state = initialState.selectedDiscountCategory,
  action
) {
  switch (action.type) {
    case types.LOAD_SELECTED_DISCOUNT_CATEGORY_SUCCESS:
      return action.payload;
    default:
      return state;
  }
}
