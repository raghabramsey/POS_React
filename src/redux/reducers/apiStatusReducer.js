import * as types from '../actions/actionTypes';
import initialState from './initialState';
import { toast } from 'react-toastify';

function actionTypeEndsInSuccess(type) {
  return type.substring(type.length - 8) === '_SUCCESS';
}

export default function apiCallStatusReducer(
  state = initialState.apiCallInProgress,
  action
) {
  if (action.type === types.API_CALL_ERROR) {
    if (action.apiError?.message) {
      if (typeof action.apiError.message == 'object') {
        const errObj = Object.keys(action.apiError?.message);
        toast.error(action.apiError.message[errObj[0]][0]);
      } else toast.error(action.apiError?.message);
    }
  }
  if (action.type === types.BEGIN_API_CALL) {
    return state + 1;
  } else if (
    action.type === types.API_CALL_ERROR ||
    actionTypeEndsInSuccess(action.type)
  ) {
    return state - 1;
  }
  return state;
}
