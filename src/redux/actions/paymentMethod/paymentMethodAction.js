import * as types from "../actionTypes";
import http from "../../../services/httpService";
import { beginApiCall, apiCallError } from "../apiCallActions";

export function loadAllPaymentMethodSuccess(allPaymentMethod){
    return { type : types.LOAD_ALL_PAYMENT_METHOD_SUCCESS, payload: allPaymentMethod};
}



export function loadAllPaymentMethod() {
    return async function (dispatch) {
        dispatch(beginApiCall());
        try {
          const { data } = await http.get("/PaymentMethod");
          dispatch(loadAllPaymentMethodSuccess(data ? data : []));
        } catch (error) {
          dispatch(apiCallError(error));
          throw error;
        }
      };
}
