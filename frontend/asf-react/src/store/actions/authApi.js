import { setList } from '../reducers/authApi.js';
export const fetchApiList = (params) => async (dispatch,getState,api)=> {
  const res = await api.get('/asf/api/getlist',{
    params: params
  });
  dispatch(setList(res));
  return res;
};
// 添加api
export const createApi = (params) => async(dispatch,getState,api) => {
  const res = await api.post('/asf/api/create',params);
  return res?.data;
};
//修改api
export const modifyApi = (params) => async(dispatch,getState,api) => {
  const res = await api.put('/asf/api/modify',params);
  return res?.data;
};
//修改api
export const modifyStatus = (params) => async(dispatch,getState,api) => {
  const res = await api.put('/asf/api/modifyStatus',params);
  return res?.data;
};
// 删除api
export const deleteApi = (id) => async(dispatch,getState,api) => {
  const res = await api.post(`/asf/api/delete/${id}`);
  return res?.data;
};