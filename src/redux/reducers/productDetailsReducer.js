import * as types from '../actions/actionTypes';
import initialState from './initialState';

export default function allProductReducer(
  state = initialState.productDetails,
  action
) {
  switch (action.type) {
    case types.LOAD_PRODUCT_DETAILS_SUCCESS:
      return action.payload;
    case types.LOAD_PRODUCT_DETAILS_PAGE_SUCCESS:
      return action.payload;
      
    case types.UPDATE_PRODUCT_DETAIL_SUCCESS:
      return action.payload;

      
    default:
      return state;
  }
}
