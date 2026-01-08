import * as types from "../actions/actionTypes";
import initialState from "./initialState";

export default function allProductReducer(
  state = initialState.allProducts,
  action
) {
  switch (action.type) {
    case types.LOAD_ALL_PRODUCT_SUCCESS:
      return action.payload;
    case types.DELETE_PRODUCT_SUCCESS:
      return action.payload;
    default:
      return state;
  }
}
