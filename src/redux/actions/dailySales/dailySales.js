import * as types from "../actionTypes";
import http from "../../../services/httpService";
import { beginApiCall, apiCallError } from "../apiCallActions";





export function loadDailySaleReportSuccess(allDSR){
    console.log("first",allDSR)
  return { type : types.LOAD_ALL_DAILY_REPORT_SUCCESS, payload: allDSR};
  
}




export function loadDailySalesReport() {
  return async function (dispatch) {
      dispatch(beginApiCall());
      try {
        const { data } = await http.get("/DailySalesReport");
        dispatch(loadDailySaleReportSuccess(data ? data : []));
      } catch (error) {
        dispatch(apiCallError(error));
        throw error;
      }
    };
}






