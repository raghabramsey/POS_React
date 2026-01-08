import * as types from "../actionTypes";
import http from "../../../services/httpService";
import { beginApiCall, apiCallError } from "../apiCallActions";

export function postProductEntrySuccess(allProductEntries) {
  return { type: types.POST_PRODUCT_ENTRY_SUCCESS, payload: allProductEntries };
}
export function loadAllProductEntrySuccess(allProductEntries) {
  return {
    type: types.LOAD_ALL_PRODUCT_ENTRY_SUCCESS,
    payload: allProductEntries,
  };
}
export function loadProductEntryByPageSucess(allProductEntries) {
  return { type: types.LOAD_PRODUCT_ENTRY_PAGE_SUCCESS, payload: allProductEntries}

}
export function loadProductDetailLowOnStockByPageSucess(allProductEntries) {
  return { type: types.LOAD_PRODUCT_DETAIL_LOW_ON_STOCK_PAGE_SUCCESS, payload: allProductEntries}

}
export function deleteProductEntrySuccess(productEntryId) {
  return { type: types.DELETE_PRODUCT_ENTRY_SUCCESS, payload: productEntryId };
}
export function loadPostProductEntry(body) {
  return async function (dispatch) {
    dispatch(beginApiCall());
    try {
      const { data } = await http.post("/ProductEntry", body);
      dispatch(postProductEntrySuccess(data ? data : []));
    } catch (error) {
      dispatch(apiCallError(error));
      throw error;
    }
  };
}

export function loadAllProductEntries() {
  return async function (dispatch) {
    dispatch(beginApiCall());
    try {
      const { data } = await http.get("/ProductEntries");
      dispatch(loadAllProductEntrySuccess(data ? data : []));
    } catch (error) {
      dispatch(apiCallError(error));
      throw error;
    }
  };
}
export function loadProductEntryByPage(page=1, search='',orderDir='desc', orderBy='',pageSize=5){
  return async function (dispatch) {
      dispatch(beginApiCall());
      try {
          const {data} = await http.get(`/ProductEntries??orderBy=${orderBy}&orderDir=${orderDir}&r=asc&page=${page}&pageSize=${pageSize}&search=${search}`);
          dispatch(loadProductEntryByPageSucess(data ? data : []));

      } catch (error) {
          dispatch(apiCallError(error));
          throw error;
      }
  }
}
export function loadProductDetailLowOnStock(){
  return async function (dispatch) {
      dispatch(beginApiCall());
      try {
          const {data} = await http.get(`/Getproductdetailslowonstock`);
          console.log("API Response:", data);
          dispatch(loadProductDetailLowOnStockByPageSucess(data ? data : []));

      } catch (error) {
          dispatch(apiCallError(error));
          throw error;
      }
  }
}
export function loadDeleteProductEntry(productEntryId) {
  return async function (dispatch) {
    dispatch(beginApiCall());
    try {
      const { data } = await http.delete(`/ProductEntry/${productEntryId}`);
      dispatch(deleteProductEntrySuccess(productEntryId));
    } catch (error) {
      dispatch(apiCallError(error));
      throw error;
    }
  };
}
