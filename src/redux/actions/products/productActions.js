import * as types from '../actionTypes';
import http from '../../../services/httpService';
import { beginApiCall, apiCallError } from '../apiCallActions';

export function loadAllProductSuccess(products) {
  return { type: types.LOAD_ALL_PRODUCT_SUCCESS, payload: products };
}
export function loadProductDetailsByPageSucess(productDetails) {
  return { type: types.LOAD_PRODUCT_DETAILS_PAGE_SUCCESS, payload: productDetails}

}

export function loadProductDetailsSuccess(productDetails) {
  return { type: types.LOAD_PRODUCT_DETAILS_SUCCESS, payload: productDetails };
}

export function loadProductSuccess(product) {
  return { type: types.LOAD_PRODUCT_SUCCESS, payload: product };
}
export function postProductSuccess(productid){
  return { type: types.POST_PRODUCT_SUCCESS, payload: productid};
}
export function postAdvisorySuccess(productid){
  return { type: types.POST_ADVISORY_SUCCESS, payload: productid};
}
export function postProductDetailSuccess(productdetailid){
  return { type: types.POST_PRODUCT_DETAIL_SUCCESS, payload: productdetailid};
}
export function deleteProductSuccess(productid){
  return { type: types.DELETE_PRODUCT_SUCCESS, payload: productid};
}
export function deleteProductDetailSuccess(productDetailid){
  return { type : types.DELETE_PRODUCT_DETAIL_SUCCESS, payload: productDetailid}
}
export function updateProductDetailSuccess(productDetails){
  return { type: types.UPDATE_PRODUCT_DETAIL_SUCCESS, payload: productDetails}
}

export function loadAllProduct() {
  return async function (dispatch) {
    dispatch(beginApiCall());
    try {
      const { data } = await http.get('/Products');
      dispatch(loadAllProductSuccess(data ? data : []));
    } catch (error) {
      dispatch(apiCallError(error));
      throw error;
    }
  };
}


export function loadPostProduct(body){
  return async function (dispatch) {
    dispatch(beginApiCall());
    try {
      const {data} = await http.post('/Products',body);
      dispatch(postProductSuccess(data ? data : []));
    } catch (error) {
      dispatch(apiCallError(error));
      throw error;
    }
  }
}
export function loadDeleteProduct(productId){
  return async function (dispatch) {
    dispatch(beginApiCall());
    try {
      const {data} = await http.delete(`/Products/${productId}`);
      dispatch(deleteProductSuccess(data ? data : []));
    } catch (error) {
      dispatch(apiCallError(error));
      throw error;
    }
  }
}
export function loadDeleteProductDetail(productDetailId){
  return async function (dispatch) {
    dispatch(beginApiCall());
    try {
      const {data} = await http.delete(`/ProductDetails/${productDetailId}`);
      dispatch(deleteProductSuccess(data ? data : []));
    } catch (error) {
      dispatch(apiCallError(error));
      throw error;
    }
  }
}
export function loadPostProductDetail(body){
  return async function (dispatch) {
    dispatch(beginApiCall());
    try {
      const {data} = await http.post('/ProductDetails',body);
      dispatch(postProductSuccess(data ? data : []));
    } catch (error) {
      dispatch(apiCallError(error));
      throw error;
    }
  }
}
export function loadPostadvisory(body){
  return async function (dispatch) {
    dispatch(beginApiCall());
    try {
      const { data } = await http.post("/advisory", body);
      dispatch(postAdvisorySuccess(data ? data : []));
    } catch (error) {
      dispatch(apiCallError(error));
      throw error;
    }
  };
}

export function loadProductDetails() {
  return async function (dispatch) {
    dispatch(beginApiCall());
    try {
      const { data } = await http.get('/ProductDetails');
      dispatch(loadProductDetailsSuccess(data ? data : []));
    } catch (error) {
      dispatch(apiCallError(error));
      throw error;
    }
  };
}
export function loadProductDetailsByPage(page=1, search='',orderDir='desc', orderBy='',pageSize=5){
  return async function (dispatch) {
      dispatch(beginApiCall());
      try {
          const {data} = await http.get(`/ProductDetails?orderBy=${orderBy}&orderDir=${orderDir}&page=${page}&pageSize=${pageSize}&search=${search}`);
          dispatch(loadProductDetailsByPageSucess(data ? data : []));

      } catch (error) {
          dispatch(apiCallError(error));
          throw error;
      }
  }
}
export function loadUpdatePrice(productDetailId, body) {
  return async function(dispatch) {
      dispatch(beginApiCall());
      try {
          const {data} = await http.patch(`/UpdateProductDetail/${productDetailId}`,body);
          dispatch(updateProductDetailSuccess(data? data: []))
      } catch (error) {
          dispatch(apiCallError(error));
          throw error;
      }
  }
}



