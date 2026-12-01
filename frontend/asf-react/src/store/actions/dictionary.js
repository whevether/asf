import { setList } from '../reducers/dictionary.js';
export const fetchDictionaryList = (params) => async (dispatch,getState,api)=> {
  const res = await api.get('/asf/dictionary/getlist',{
    params: params
  });
  dispatch(setList(res));
  return res;
};
// 添加岗位
export const createDictionary = (params) => async(dispatch,getState,api) => {
  const res = await api.post('/asf/dictionary/create',params);
  return res?.data;
};
//修改岗位
export const modifyDictionary = (params) => async(dispatch,getState,api) => {
  const res = await api.put('/asf/dictionary/modify',params);
  return res?.data;
};
// 删除岗位
export const deleteDictionary = (id) => async(dispatch,getState,api) => {
  const res = await api.post(`/asf/dictionary/delete/${id}`);
  return res?.data;
};