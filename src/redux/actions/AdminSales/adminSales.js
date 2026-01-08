import * as types from "../actionTypes";
import http from "../../../services/httpService";
import { beginApiCall, apiCallError } from "../apiCallActions";



export function loadAdminSaleSuccess(allJournal){
    return { type : types.LOAD_ALL_ADMIN_SALES_SUCCESS, payload: allJournal};
}



export function loadAdminSales() {
    return async function (dispatch) {
        dispatch(beginApiCall());
        try {
          const { data } = await http.get("/TotalDailySales");
          dispatch(loadAdminSaleSuccess(data ? data : []));
        } catch (error) {
          dispatch(apiCallError(error));
          throw error;
        }
      };
}

export function loadAdminSalesByPage(page=1, search='',orderDir='desc', orderBy='',pageSize=5){
    return async function (dispatch) {
        dispatch(beginApiCall());
        try {
            const {data} = await http.get(`/TotalDailySales?orderBy=${orderBy}&orderDir=${orderDir}&page=${page}&pageSize=${pageSize}&search=${search}`);
            
            dispatch(loadAdminSaleSuccess(data ? data : []));
  
        } catch (error) {
            dispatch(apiCallError(error));
            throw error;
        }
    }
  }