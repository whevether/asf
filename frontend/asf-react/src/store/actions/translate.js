import { setList } from '../reducers/translate.js';
export const fetchTranslateList = (params) => async (dispatch,getState,api)=> {
  const res = await api.get('/asf/translate/getlist',{
    params: params
  });
  dispatch(setList(res));
  return res;
};
// 添加多语言
export const createTranslate = (params) => async(dispatch,getState,api) => {
  const res = await api.post('/asf/translate/create',params);
  return res?.data;
};
//修改多语言
export const modifyTranslate = (params) => async(dispatch,getState,api) => {
  const res = await api.put('/asf/translate/modify',params);
  return res?.data;
};
// 删除多语言
export const deleteTranslate = (id) => async(dispatch,getState,api) => {
  const res = await api.post(`/asf/translate/delete/${id}`);
  return res?.data;
};