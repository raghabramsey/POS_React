import * as types from "../actions/actionTypes";
import initialState from "./initialState";

export default function allSupplierReducer(
  state = initialState.allSuppliers,
  action
) {
  switch (action.type) {
    case types.LOAD_SUPPLIERS_SUCCESS:
      return action.payload;
    case types.POST_SUPPLIERS_SUCCESS:
      return action.payload;
    case types.DELETE_PRODUCT_ENTRY_SUCCESS:
      return state
        ? state.filter((item) => item.SupplierId !== action.payload)
        : state;
    default:
      return state;
  }
}
