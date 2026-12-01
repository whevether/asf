import { combineReducers } from '@reduxjs/toolkit';
import common from './common.js';
import account from './account.js';
import audio from './audio.js';
import permission from './permission.js';
import menu from './menu.js';
import role from './role.js';
import authApi from './authApi.js';
import editor from './editor.js';
import tenancy from './tenancy.js';
import department from './department.js';
import translate from './translate.js';
import dictionary from './dictionary.js';
import post from './post.js';
import country from './country.js';
import member from './member.js';
const rootReducer = combineReducers({
  common,
  account,
  audio,
  tenancy,
  department,
  translate,
  dictionary,
  post,
  role,
  authApi,
  editor,
  menu,
  permission,
  country,
  member
});
export default rootReducer;
