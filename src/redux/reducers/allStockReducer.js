import * as types from "../actions/actionTypes";
import initialState from "./initialState";

export default function allStockReducer(
  state = initialState.allStocks,
  action
) {
  switch (action.type) {
    case types.LOAD_ALL_STOCK_SUCCESS:
      return action.payload;
    case types.LOAD_STOCK_PAGE_SUCCESS:
      return action.payload;
    case types.UPDATE_PRICE_SUCCESS:
      return action.payload;
      case types.UPDATE_PRICE_SUCCESS:
        return action.payload;
    default:
      return state;
  }
}
