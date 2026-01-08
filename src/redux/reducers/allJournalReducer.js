import * as types from '../actions/actionTypes';
import initialState from './initialState';

export default function allJournalReducer(
    state = initialState.allJournal, action
){
    switch(action.type){
        case types.LOAD_ALL_JOURNAL_SUCCESS:
            return action.payload;
     
        default:
            return state;
    }
}