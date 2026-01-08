import * as types from '../actionTypes';
import http from '../../../services/httpService';
import { beginApiCall, apiCallError } from '../apiCallActions';

export function loadSuppliersSuccess(suppliers) {
    return { type: types.LOAD_SUPPLIERS_SUCCESS, payload: suppliers };
  }
export function deleteSupplierSuccess(supplierId) {
  return{ type:  types.DELETE_PRODUCT_ENTRY_SUCCESS, payload: supplierId}
}
export function postSupplierSuccess(suppliers) {
  return{ type: types.POST_SUPPLIERS_SUCCESS, payload: suppliers}
}
  
export function loadAllSupllier() {
    return async function (dispatch) {
      dispatch(beginApiCall());
      try {
        const { data } = await http.get('/Suppliers');
        dispatch(loadSuppliersSuccess(data ? data : []));
      } catch (error) {
        dispatch(apiCallError(error));
        throw error;
      }
    };
  }
  export function loadSupplierByPage(page=1, search='',pageSize=5){
    return async function (dispatch) {
        dispatch(beginApiCall());
        try {
            const {data} = await http.get(`/supplier?orderBy=lastname&orderDir=asc&page=${page}&pageSize=${pageSize}&search=${search}`);
            dispatch(loadSuppliersSuccess(data ? data : []));
  
        } catch (error) {
            dispatch(apiCallError(error));
            throw error;
        }
    }
  }
export function loadPostSupplier(body) {
  return async function (dispatch) {
    dispatch(beginApiCall());
    try {
      const {data} = await http.post('/Suppliers',body);
      dispatch(postSupplierSuccess(data ? data : []));
    } catch (error) {
      dispatch(apiCallError(error));
      throw error;
    }
  }
}
export function loadDeleteSupplier(supplierId) {
  return async function (dispatch) {
    dispatch(beginApiCall());
    try {
      const { data } = await http.delete(`/Suppliers/${supplierId}`);
      dispatch(deleteSupplierSuccess(supplierId));
    } catch (error) {
      dispatch(apiCallError(error));
      throw error;
    }
  };
}