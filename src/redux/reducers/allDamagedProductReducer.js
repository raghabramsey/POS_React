import * as types from "../actions/actionTypes";
import initialState from "./initialState";

export default function allDamagedProductReducer(
  state = initialState.allDamagedProduct,
  action
) {
  switch (action.type) {
    case types.LOAD_ALL_DAMAGED_PRODUCT_SUCCESS:
      return action.payload;
    case types.UPDATE_PARCHASE_RETURN_SUCCESS:
     return action.payload;
 
    default:
      return state;
  }
}
