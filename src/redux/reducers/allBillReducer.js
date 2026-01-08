import * as types from "../actions/actionTypes";
import initialState from "./initialState";

export default function allBillReducer(state = initialState.allBill, action) {
  switch (action.type) {
    case types.LOAD_ALL_BILL_SUCCESS:
      return action.payload;
    case types.LOAD_BILL_PAGE_SUCCESS:
      return action.payload;
    case types.POST_BILL_SUCCESS:
      return action.payload;
    case types.DELETE_BILL_DETAIL_SUCCESS:
      return state
        ? state.filter((item) => item.BillDetailId !== action.payload)
        : state;
    default:
      return state;
  }
}
