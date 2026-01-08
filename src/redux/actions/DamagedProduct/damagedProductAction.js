import * as types from '../actionTypes';
import http from '../../../services/httpService';
import { beginApiCall, apiCallError } from '../apiCallActions';

export function loadAllDamagedProductSuccess(damagedProducts) {
  return { type: types.LOAD_ALL_DAMAGED_PRODUCT_SUCCESS, payload: damagedProducts };
}
export function loadAllPurchaseReturnSuccess(damagedProducts) {
    return { type: types.LOAD_ALL_PURCHASE_RETURN_SUCCESS, payload: damagedProducts };
  }
export function updatePriceSuccess(damagedProducts){
    return {
        type: types.UPDATE_PARCHASE_RETURN_SUCCESS, payload: damagedProducts
    }
}


export function loadAllDamagedProductByPage(page=1, search='',orderDir='desc', orderBy='', pageSize=5){
    return async function (dispatch) {
        dispatch(beginApiCall());
        try {
            const {data} = await http.get(`/DamagedProducts?orderBy=${orderBy}&orderDir=${orderDir}&page=${page}&pageSize=${pageSize}&search=${search}`);
            dispatch(loadAllDamagedProductSuccess(data ? data : []));
  
        } catch (error) {
            dispatch(apiCallError(error));
            throw error;
        }
    }
  }
  export function loadAllPurchaseReturnByPage(page=1, search='',orderDir='desc', orderBy='', pageSize=5){
    return async function (dispatch) {
        dispatch(beginApiCall());
        try {
            const {data} = await http.get(`/PurchaseReturn?orderBy=${orderBy}&orderDir=${orderDir}&page=${page}&pageSize=${pageSize}&search=${search}`);
            dispatch(loadAllPurchaseReturnSuccess(data ? data : []));
  
        } catch (error) {
            dispatch(apiCallError(error));
            throw error;
        }
    }
  }
  export function loadUpdatePurchaseReturn( body) {
    return async function(dispatch) {
        dispatch(beginApiCall());
        try {
            const {data} = await http.patch(`/UpdateDamageOroducts`,body);
            dispatch(updatePriceSuccess(data? data: []))
        } catch (error) {
            dispatch(apiCallError(error));
            throw error;
        }
    }
}

