import * as types from "../actions/actionTypes";
import initialState from "./initialState";

export default function allDiscountAnalysisCategoryReducer(
  state = initialState.allDiscountAnalysisCategory,
  action
) {
  switch (action.type) {
    case types.LOAD_ALL_DISCOUNT_ANALYSIS_CATEGORY_SUCCESS:
      return action.payload;
    default:
      return state;
  }
}
