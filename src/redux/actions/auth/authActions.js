import * as types from "../actionTypes";
import http from "../../../services/httpService";
import { beginApiCall, apiCallError } from "../apiCallActions";
export function postAuthSuccess(authid) {
    
    global.Authkey = authid;
    return { type: types.POST_AUTH_SUCCESS, payload: authid };
  }

  export function loadPostAuth(body) {
    return async function (dispatch) {
      dispatch(beginApiCall());
      try {
        const { data } = await http.post("/login", body);
        dispatch(postAuthSuccess(data ? data.AuthKey : []));
      } catch (error) {
        dispatch(apiCallError(error));
        throw error;
      }
    };
  }