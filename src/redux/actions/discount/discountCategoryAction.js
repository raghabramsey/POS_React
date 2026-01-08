import * as types from "../actionTypes";
import http from "../../../services/httpService";
import { beginApiCall, apiCallError } from "../apiCallActions";

export function postDiscountCategorySuccess(allDiscountCategory){
  return{ type: types.POST_DISCOUNT_CATEGORY_SUCCESS, payload: allDiscountCategory};
}

export function loadAllDiscountCategorySuccess(allDiscountCategory){
    return { type : types.LOAD_ALL_DISCOUNT_CATEGORY_SUCCESS, payload: allDiscountCategory};
}

export function loadSelectedDiscountCategorySuccess(selectedDiscountCategory){
  return{ type:  types.LOAD_SELECTED_DISCOUNT_CATEGORY_SUCCESS, payload: selectedDiscountCategory}
}

export function loadAllDiscountCategory() {
    return async function (dispatch) {
        dispatch(beginApiCall());
        try {
          const { data } = await http.get("/DiscountCategory");
          dispatch(loadAllDiscountCategorySuccess(data ? data : []));
        } catch (error) {
          dispatch(apiCallError(error));
          throw error;
        }
      };
}

export function loadSelectedDiscountCategory() {
  return async function (dispatch) {
      dispatch(beginApiCall());
      try {
        const { data } = await http.get("/SelectedDiscountCategory");
        dispatch(loadSelectedDiscountCategorySuccess(data ? data : []));
      } catch (error) {
        dispatch(apiCallError(error));
        throw error;
      }
    };
}


export function postDiscountCategory(body){
  return async function (dispatch) {
    dispatch(beginApiCall());
    try {
      const { data } = await http.post("/DiscountCategory", body);
      dispatch(postDiscountCategorySuccess(data ? data : []));
    } catch (error) {
      dispatch(apiCallError(error));
      throw error;
    }
  };
}
