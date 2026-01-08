import * as types from "../actions/actionTypes";
import initialState from "./initialState";

export default function allPurchaseReturn(
  state = initialState.allPurchaseReturn,
  action
) {
  switch (action.type) {
    case types.LOAD_ALL_PURCHASE_RETURN_SUCCESS:
      return action.payload;
  
    default:
      return state;
  }
}
