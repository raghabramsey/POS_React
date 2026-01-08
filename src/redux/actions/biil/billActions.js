import * as types from "../actionTypes";
import http from "../../../services/httpService";
import { beginApiCall, apiCallError } from "../apiCallActions";

export function postBillSuccess(billid) {
  return { type: types.POST_BILL_SUCCESS, payload: billid };
}
export function loadAllBillSucess(bill) {
  return { type: types.LOAD_ALL_BILL_SUCCESS, payload: bill}

}
export function loadBillByPageSucess(bills) {
  return { type: types.LOAD_BILL_PAGE_SUCCESS, payload: bills}

}

export function deleteBillDetailSuccess(billid){
  return { type: types.DELETE_BILL_DETAIL_SUCCESS, payload: billid}
}

export function loadAllBill(){
  return async function (dispatch) {
      dispatch(beginApiCall());
      try {
          const {data} = await http.get('/bill');
          dispatch(loadAllBillSucess(data ? data : []));

      } catch (error) {
          dispatch(apiCallError(error));
          throw error;
      }
  }
}
export function loadBillByPage(page=1, search='',orderDir='desc', orderBy='', pageSize=5){
  return async function (dispatch) {
      dispatch(beginApiCall());
      try {
          const {data} = await http.get(`/bill?orderBy=${orderBy}&orderDir=${orderDir}&page=${page}&pageSize=${pageSize}&search=${search}`);
          dispatch(loadBillByPageSucess(data ? data : []));

      } catch (error) {
          dispatch(apiCallError(error));
          throw error;
      }
  }
}
export function loadPostBill(body) {
  return async function (dispatch) {
    dispatch(beginApiCall());
    try {
      const { data } = await http.post("/bill", body);
      dispatch(postBillSuccess(data ? data : []));
    } catch (error) {
      dispatch(apiCallError(error));
      throw error;
    }
  };
}

export function loadDeleteBillDetail(billdetailids, billId){
  return async function(dispatch){
    dispatch(beginApiCall());
    try {
      const {data} = await http.delete(`/billdetail/${billdetailids}/${billId}`);
      dispatch(deleteBillDetailSuccess(billdetailids));
    } catch (error) {
      dispatch(apiCallError(error));
      throw error;
    }
  }
}

export function RePrintBill(body){
  return async function(dispatch){
    dispatch(beginApiCall());
    try {
      const {data} = await http.post(`/ReBillPrint`,body);
      dispatch(postBillSuccess(data ? data : []));
    } catch (error) {
      dispatch(apiCallError(error));
      throw error;
    }
  }
}