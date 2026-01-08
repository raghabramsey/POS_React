import * as types from "../actions/actionTypes";
import initialState from "./initialState";

export default function allProductEntryReducer(
  state = initialState.allProductEntry,
  action
) {
  switch (action.type) {
    case types.POST_PRODUCT_ENTRY_SUCCESS:
      return action.payload;
    case types.LOAD_ALL_PRODUCT_ENTRY_SUCCESS:
      return  action.payload;
    case types.LOAD_PRODUCT_ENTRY_PAGE_SUCCESS:
      return action.payload;
    case types.LOAD_PRODUCT_DETAIL_LOW_ON_STOCK_PAGE_SUCCESS:
      return action.payload;
    case types.DELETE_PRODUCT_ENTRY_SUCCESS:
      return state?state.filter(item=>item.ProductEntryId!==action.payload):state;

    default:
      return state;
  }
}
