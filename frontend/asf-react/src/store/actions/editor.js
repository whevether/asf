import { setList, setTitles } from '../reducers/editor.js';
// 获取富文本分页列表
export const getList = (params) => async (dispatch,getState,api)=>{
  const res = await api.get('/asf/editor/getlist',{
    params: params
  });
  dispatch(setList(res));
};
// 获取富文本标题列表
export const getEditorList = () => async (dispatch,getState,api)=>{
  const res = await api.get('/asf/editor/getlists');
  dispatch(setTitles(res?.data));
};
// 修改富文本
export const createEditor = (params) => async (dispatch,getState,api) => {
  const res = await api.post('/asf/editor/create',params);
  return res?.data;
};
// 修改富文本
export const modifyEditor = (params) => async (dispatch,getState,api) => {
  const res = await api.put('/asf/editor/modify',params);
  return res?.data;
};
// 获取富文本内容
export const getEditor = (params)=>async(dispatch,getState,api)=>{
  const res = await api.get('/asf/editor/getEditor',{
    params: params
  });
  return res?.data;
};
