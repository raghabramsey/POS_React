import * as types from "../actionTypes";
import http from "../../../services/httpService";
import { beginApiCall, apiCallError } from "../apiCallActions";

export function loadAllDailySalesReportSuccess(allReport){
    return { type : types.LOAD_ALL_DAILY_SALES_REPORT_SUCCESS, payload: allReport};
}



export function loadAllDailySalesReport(year,month,day) {
    return async function (dispatch) {
        dispatch(beginApiCall());
        try {
          const { data } = await http.get(`/DailyChart?year=${year}&month=${month}&day=${day}`);
          dispatch(loadAllDailySalesReportSuccess(data ? data : []));
        } catch (error) {
          dispatch(apiCallError(error));
          throw error;
        }
      };
}
