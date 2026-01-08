import * as types from '../actionTypes';
import http from '../../../services/httpService';
import { beginApiCall, apiCallError } from '../apiCallActions';

export function loadAllStockSuccess(allstocks){
    return { type: types.LOAD_ALL_STOCK_SUCCESS, payload: allstocks}
}
export function loadStockByPageSucess(allstocks) {
    return { type: types.LOAD_STOCK_PAGE_SUCCESS, payload: allstocks}
  
  }
  
  
export function updatePriceSuccess(allstocks){
    return {
        type: types.UPDATE_PRICE_SUCCESS, payload: allstocks
    }
}


export function updateQuantitySuccess(allstocks){
    return {
    }
}
export function loadAllStock() {
    return async function(dispatch) {
        dispatch(beginApiCall());
        try {
            const {data} = await http.get('/Stock');
        
            dispatch(loadAllStockSuccess(data? data: []))
        } catch (error) {
            dispatch(apiCallError(error));
            throw error;
        }
    }
}
export function loadAllStk() {
    return async function(dispatch) {
        dispatch(beginApiCall());
        try {
            const {data} = await http.get('/AllStk');
        
            dispatch(loadAllStockSuccess(data? data: []))
        } catch (error) {
            dispatch(apiCallError(error));
            throw error;
        }
    }
}

export function loadStockByPage(page=1, search='',orderDir='desc', orderBy='',pageSize=5){
    return async function (dispatch) {
        dispatch(beginApiCall());
        try {
            const {data} = await http.get(`/Stock?orderBy=${orderBy}&orderDir=${orderDir}&page=${page}&pageSize=${pageSize}&search=${search}`);
            
            dispatch(loadStockByPageSucess(data ? data : []));
  
        } catch (error) {
            dispatch(apiCallError(error));
            throw error;
        }
    }
  }
  export function loadStockCounterByPage(page=1, search='',orderDir='desc', orderBy='',pageSize=5){
    return async function (dispatch) {
        dispatch(beginApiCall());
        try {
            const {data} = await http.get(`/StockCounter?orderBy=${orderBy}&orderDir=${orderDir}&page=${page}&pageSize=${pageSize}&search=${search}`);
            
            dispatch(loadStockByPageSucess(data ? data : []));
  
        } catch (error) {
            dispatch(apiCallError(error));
            throw error;
        }
    }
  }

export function loadUpdatePrice(stockid, body) {
    return async function(dispatch) {
        dispatch(beginApiCall());
        try {
            const {data} = await http.patch(`/UpdatePrice/${stockid}`,body);
            dispatch(updatePriceSuccess(data? data: []))
        } catch (error) {
            dispatch(apiCallError(error));
            throw error;
        }
    }
}


export function loadUpdateQuantity(stockid, body) {
    return async function(dispatch) {
        dispatch(beginApiCall());
        try {
            const {data} = await http.patch(`/UpdateQuantity/${stockid}`,body);
            dispatch(updatePriceSuccess(data? data: []))
        } catch (error) {
            dispatch(apiCallError(error));
            throw error;
        }
    }
}