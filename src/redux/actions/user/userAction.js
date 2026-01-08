import * as types from '../actionTypes';
import http from '../../../services/httpService';
import { beginApiCall, apiCallError } from '../apiCallActions';

export function postUserSuccess(users){
    return{ type: types.POST_USER_SUCCESS, payload:users}
}

export function loadUserSuccess(users){
    return { type: types.LOAD_ALL_USER_SUCCESS, payload: users};
}

export function loadUserExcelSuccess(users){
    return { type: types.LOAD_ALL_USER_EXCEL_SUCCESS, payload: users};
}

export function loadUserRolesSuccess(userRoles){
    return {type: types.LOAD_ALL_USER_ROLES_SUCCESS, payload: userRoles};
}

export function loadPostUser(body){
    return async function(dispatch){
        dispatch(beginApiCall());
        try {
            const {data}=  await http.post('/users',body);
            dispatch(postUserSuccess(data ? data : []));
        } catch (error) {
            dispatch(apiCallError(error));
            throw error;
        }
    }
}

export const downloadExcel=async()=>{

        try {
            const{data} = await http.get('/usersExcel');
            
            return data;
        } catch (error) {
            throw error;
        }
    
}

export function downloadUserExcel(){
    return async function(dispatch){
        dispatch(beginApiCall());
        try {
            const{data} = await http.get('/usersExcel');
            
            dispatch(loadUserExcelSuccess(data? data : []));
        } catch (error) {
            dispatch(apiCallError(error));
            throw error;
        }
    }
}

export function loadAllUsers(){
    return async function (dispatch){
        dispatch(beginApiCall());
        try {
            const{data} = await http.get('/users');
            dispatch(loadUserSuccess(data? data : []));
        } catch (error) {
            dispatch(apiCallError(error));
            throw error;
        }
    }
}

export function loadAllUserRoles(){
    return async function(dispatch){
        try {
            const {data} = await http.get('/userroles');
            dispatch(loadUserRolesSuccess(data? data : []));
        } catch (error) {
            dispatch(apiCallError(error));
            throw error;
        }
    }
}