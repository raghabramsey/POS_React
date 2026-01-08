import * as types from "../actionTypes";
import http from "../../../services/httpService";
import { beginApiCall, apiCallError } from "../apiCallActions";

export function loadAllCustomerSuccess(allCustomer){
    return { type : types.LOAD_ALL_CUSTOMER_SUCCESS, payload: allCustomer};
}

export function loadCustomerByPageSuccess(allCustomer) {
  return { type: types.LOAD_CUSTOMER_PAGE_SUCCESS, payload: allCustomer}

}

export function postCustomerSuccess(allCustomer){
  return{ type: types.POST_CATEGORY_SUCCESS, payload: allCustomer};
}
export function deleteCustomerSuccess(customerId) {
    return { type: types.DELETE_CUSTOMER_CATEGORY_SUCCESS, payload: customerId};
}

export function loadPostCustomer(body){
  return async function (dispatch) {
    dispatch(beginApiCall());
    try {
      const { data } = await http.post("/Customer", body);
      dispatch(postCustomerSuccess(data ? data : []));
    } catch (error) {
      dispatch(apiCallError(error));
      throw error;
    }
  };
}
export function loadAllCustomer() {
    return async function (dispatch) {
        dispatch(beginApiCall());
        try {
          const { data } = await http.get("/customer");
          dispatch(loadAllCustomerSuccess(data ? data : []));
        } catch (error) {
          dispatch(apiCallError(error));
          throw error;
        }
      };
}
export function loadCustomerByPage(page=1, search='',pageSize=5){
  return async function (dispatch) {
      dispatch(beginApiCall());
      try {
          const {data} = await http.get(`/customer?orderBy=lastname&orderDir=asc&page=${page}&pageSize=${pageSize}&search=${search}`);
          dispatch(loadCustomerByPageSuccess(data ? data : []));

      } catch (error) {
          dispatch(apiCallError(error));
          throw error;
      }
  }
}
export function loadDeleteCustomer(customerId) {
    return async function (dispatch) {
      dispatch(beginApiCall());
      try {
        const { data } = await http.delete(`/Customer/${customerId}`);
        dispatch(deleteCustomerSuccess(customerId));
      } catch (error) {
        dispatch(apiCallError(error));
        throw error;
      }
    };
  }