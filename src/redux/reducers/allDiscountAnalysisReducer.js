import * as types from "../actions/actionTypes";
import initialState from "./initialState";

export default function allDiscountAnalysisReducer(
  state = initialState.allDiscountAnalysis,
  action
) {
  switch (action.type) {
    case types.LOAD_ALL_DISCOUNT_SUCCESS:
      return action.payload;
    default:
      return state;
  }
}
