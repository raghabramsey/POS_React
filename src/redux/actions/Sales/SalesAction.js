import * as types from "../actionTypes";
import http from "../../../services/httpService";
import { beginApiCall, apiCallError } from "../apiCallActions";



export function loadSaleSuccess(allJournal){
    return { type : types.LOAD_ALL_SALES_SUCCESS, payload: allJournal};
}

export function loadSaleReportSuccess(allJournal){
  return { type : types.LOAD_ALL_SALES_REPORT_SUCCESS, payload: allJournal};
}



export function loadSales() {
    return async function (dispatch) {
        dispatch(beginApiCall());
        try {
          const { data } = await http.get("/DailySales");
          dispatch(loadSaleSuccess(data ? data : []));
        } catch (error) {
          dispatch(apiCallError(error));
          throw error;
        }
      };
}

export function loadSalesReport(body) {
  return async function (dispatch) {
      dispatch(beginApiCall());
      try {
        const { data } = await http.post(`/SalesReport`, body);
        dispatch(loadSaleReportSuccess(data ? data : []));
      } catch (error) {
        dispatch(apiCallError(error));
        throw error;
      }
    };
}


export function loadSalesByPage(page=1, search='',orderDir='desc', orderBy='',pageSize=5){
    return async function (dispatch) {
        dispatch(beginApiCall());
        try {
            const {data} = await http.get(`/DailySales?orderBy=${orderBy}&orderDir=${orderDir}&page=${page}&pageSize=${pageSize}&search=${search}`);
            
            dispatch(loadSaleSuccess(data ? data : []));
  
        } catch (error) {
            dispatch(apiCallError(error));
            throw error;
        }
    }
  }