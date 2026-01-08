import * as types from '../actionTypes';
import http from '../../../services/httpService';
import { beginApiCall, apiCallError } from '../apiCallActions';

export function loadAllCategorySucess(category) {
    return { type: types.LOAD_ALL_CATEGORY_SUCCESS, payload: category}

}
export function postCategorySuccess(productid){
    return { type: types.POST_CATEGORY_SUCCESS, payload: productid};
  }

export function loadAllCategory(){
    return async function (dispatch) {
        dispatch(beginApiCall());
        try {
            const {data} = await http.get('/category');
            dispatch(loadAllCategorySucess(data ? data : []));

        } catch (error) {
            dispatch(apiCallError(error));
            throw error;
        }
    }
}
export function loadPostCategory(body){
    return async function (dispatch) {
      dispatch(beginApiCall());
      try {
        const {data} = await http.post('/category',body);
        dispatch(postCategorySuccess(data ? data : []));
      } catch (error) {
        dispatch(apiCallError(error));
        throw error;
      }
    }
  }

