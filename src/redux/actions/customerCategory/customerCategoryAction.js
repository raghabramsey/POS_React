import * as types from "../actionTypes";
import http from "../../../services/httpService";
import { beginApiCall, apiCallError } from "../apiCallActions";

export function loadAllCustomerCategorySuccess(allCustomerCategory){
    return { type : types.LOAD_ALL_CUSTOMER_CATEGORY_SUCCESS, payload: allCustomerCategory};
}
export function postCustomerCategorySuccess(allCustomerCategories){
  return{ type: types.POST_CUSTOMER_CATEGORY_SUCCESS, payload: allCustomerCategories};
}
export function deleteCustomerCategorySuccess(customerCategoryId) {
    return { type: types.DELETE_CUSTOMER_CATEGORY_SUCCESS, payload: customerCategoryId};
}

export function loadPostCustomerCategory(body){
  return async function (dispatch) {
    dispatch(beginApiCall());
    try {
      const { data } = await http.post("/CustomerCategory", body);
      dispatch(postCustomerCategorySuccess(data ? data : []));
    } catch (error) {
      dispatch(apiCallError(error));
      throw error;
    }
  };
}
export function loadAllCustomerCategory() {
    return async function (dispatch) {
        dispatch(beginApiCall());
        try {
          const { data } = await http.get("/customerCategory");
          dispatch(loadAllCustomerCategorySuccess(data ? data : []));
        } catch (error) {
          dispatch(apiCallError(error));
          throw error;
        }
      };
}
export function loadDeleteCustomerCategory(customerCategoryId) {
    return async function (dispatch) {
      dispatch(beginApiCall());
      try {
        const { data } = await http.delete(`/CustomerCategory/${customerCategoryId}`);
        dispatch(deleteCustomerCategorySuccess(customerCategoryId));
      } catch (error) {
        dispatch(apiCallError(error));
        throw error;
      }
    };
  }