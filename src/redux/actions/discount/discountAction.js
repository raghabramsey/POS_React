import * as types from "../actionTypes";
import http from "../../../services/httpService";
import { beginApiCall, apiCallError } from "../apiCallActions";

export function loadAllDiscountAnalysisSuccess(allDiscountAnalysis){
    return{ type: types.LOAD_ALL_DISCOUNT_SUCCESS, payload: allDiscountAnalysis};
}
export function loadAllDiscountAnalysisCategorySuccess(allDiscountAnalysisCategory){
  return{ type: types.LOAD_ALL_DISCOUNT_ANALYSIS_CATEGORY_SUCCESS, payload: allDiscountAnalysisCategory};
}

export function loadAllDiscountProductDetailSuccess(allDiscountProductAnalysis){
  return{ type: types.LOAD_ALL_DISCOUNT_PRODUCT_DETAIL_SUCCESS, payload: allDiscountProductAnalysis};
}
export function loadAllDiscountProductSuccess(allDiscountProduct){
  return{ type: types.LOAD_ALL_DISCOUNT_PRODUCT_SUCCESS, payload: allDiscountProduct};
}
export function loadDiscountPercentSuccess(discountPercent){
  return{ type: types.LOAD_DISCOUNT_PERCENT_SUCCESS, payload: discountPercent};
}
export function postDiscountSuccess(allDiscount){
    return{ type: types.POST_DISCOUNT_SUCCESS, payload: allDiscount};
  }

  export function postProductDiscountSuccess(allDiscount){
    return{ type: types.POST_PRODUCT_DISCOUNT_SUCCESS, payload: allDiscount};
  }
  export function postProductDetailDiscountSuccess(allProductDetailDiscount){
    return{ type: types.POST_PRODUCT_DETAIL_DISCOUNT_SUCCESS, payload: allProductDetailDiscount};
  }
  export function deleteDiscountSuccess(alldiscount){
    return{ type: types.DELETE_DISCOUNT_SUCCESS, payload: alldiscount}
  }
export function loadDiscountAnalysisByPage( page=1, search='',orderDir='desc', orderBy='', pageSize=5){
    return async function (dispatch) {
        dispatch(beginApiCall());
        try {
            const {data} = await http.get(`/StockForDiscountAnalysis?orderBy=${orderBy}&orderDir=${orderDir}&page=${page}&pageSize=${pageSize}&search=${search}`);
            dispatch(loadAllDiscountAnalysisSuccess(data ? data : []));
  
        } catch (error) {
            dispatch(apiCallError(error));
            throw error;
        }
    }
  }

  export function loadDiscountAnalysisCategoryByPage(discountCategoryId, categoryId= '0', page=1, search='',orderDir='desc', orderBy='', pageSize=5){
    return async function (dispatch) {
        dispatch(beginApiCall());
        try {
            const {data} = await http.get(`/StockForDiscountAnalysisCategory/${discountCategoryId}/${categoryId}?orderBy=${orderBy}&orderDir=${orderDir}&page=${page}&pageSize=${pageSize}&search=${search}`);
            dispatch(loadAllDiscountAnalysisCategorySuccess(data ? data : []));
  
        } catch (error) {
            dispatch(apiCallError(error));
            throw error;
        }
    }
  }
  export function loadDiscountProductDetailByPage(discountCategoryId,  page, search='',orderDir='desc', orderBy='', pageSize=5){
    return async function (dispatch) {
        dispatch(beginApiCall());
        try {
            const {data} = await http.get(`/DiscountProductDetail/${discountCategoryId}?orderBy=${orderBy}&orderDir=${orderDir}&page=${page}&pageSize=${pageSize}&search=${search}`);
            dispatch(loadAllDiscountProductDetailSuccess(data ? data : []));
  
        } catch (error) {
            dispatch(apiCallError(error));
            throw error;
        }
    }
  }

  export function loadDiscountProductByPage(discountCategoryId,  page, search='',orderDir='desc', orderBy='', pageSize=5){
    return async function (dispatch) {
        dispatch(beginApiCall());
        try {
            const {data} = await http.get(`/DiscountProduct/${discountCategoryId}?orderBy=${orderBy}&orderDir=${orderDir}&page=${page}&pageSize=${pageSize}&search=${search}`);
            dispatch(loadAllDiscountProductSuccess(data ? data : []));
  
        } catch (error) {
            dispatch(apiCallError(error));
            throw error;
        }
    }
  }

  export function loadPostDiscount(body,discountId){
    return async function (dispatch) {
      dispatch(beginApiCall());
      try {
        const { data } = await http.post(`/DiscountProduct/${discountId}`, body);
        dispatch(postDiscountSuccess(data ? data : []));
      } catch (error) {
        dispatch(apiCallError(error));
        throw error;
      }
    };
  }

  export function loadPostProductDiscount(body){
    return async function (dispatch) {
      dispatch(beginApiCall());
      try {
        const { data } = await http.post(`/ProductDiscount`, body);
        dispatch(postProductDiscountSuccess(data ? data : []));
      } catch (error) {
        dispatch(apiCallError(error));
        throw error;
      }
    };
  }
  export function loadPostProductDetailDiscount(body){
    return async function (dispatch) {
      dispatch(beginApiCall());
      try {
        const { data } = await http.post(`/ProductDiscount`, body);
        dispatch(postProductDetailDiscountSuccess(data ? data : []));
      } catch (error) {
        dispatch(apiCallError(error));
        throw error;
      }
    };
  }
  export function loadDeleteDiscount(discountId){
    return async function (dispatch) {
      dispatch(beginApiCall());
      try {
        const { data } = await http.delete(`/ProductDiscount/${discountId}`);
        dispatch(deleteDiscountSuccess(data ? data : []));
      } catch (error) {
        dispatch(apiCallError(error));
        throw error;
      }
    };
  }
  export function loadDiscountPercent(discountCategoryId, stockId){
    return async function (dispatch) {
        dispatch(beginApiCall());
        try {
            const {data} = await http.get(`/DiscountPercent/${discountCategoryId}/${stockId}`);
            dispatch(loadDiscountPercentSuccess(data ? data : []));
  
        } catch (error) {
            dispatch(apiCallError(error));
            throw error;
        }
    }
  }