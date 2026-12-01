import { setList } from '../reducers/audio.js';
// 获取权限列表
export const fetchAudioList = (params) => async (dispatch,getState,api)=> {
  const res = await api.get('/asf/audio/getloglist',{
    params: params
  });
  dispatch(setList(res));
  return res;
};
// 删除日志
export const deleteAudio = (data) => async (dispatch,getState,api)=> {
  const res = await api.post(`/asf/audio/deletelog`,data);
  return res;
};