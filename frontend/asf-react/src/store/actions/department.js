import { setList } from '../reducers/department.js';
export const fetchDepartmentList = (params) => async (dispatch,getState,api)=> {
  const res = await api.get('/asf/department/getlist',{
    params: params
  });
  dispatch(setList(res));
  return res;
};
// 添加部门
export const createDepartment = (params) => async(dispatch,getState,api) => {
  const res = await api.post('/asf/department/create',params);
  return res?.data;
};
//修改部门
export const modifyDepartment = (params) => async(dispatch,getState,api) => {
  const res = await api.put('/asf/department/modify',params);
  return res?.data;
};
//修改部门状态
export const modifyStatus = (params) => async(dispatch,getState,api) => {
  const res = await api.put('/asf/department/modifyStatus',params);
  return res?.data;
};
// 部门详情
export const detailsDepartment = (params) => async(dispatch,getState,api) => {
  const res = await api.get('/asf/department/details',{
    params: params
  });
  return res?.data;
};
// 删除部门
export const deleteDepartment = (id) => async(dispatch,getState,api) => {
  const res = await api.post(`/asf/department/delete/${id}`);
  return res?.data;
};
//分配角色到部门
export const assignRole = (params) => async(dispatch,getState,api) => {
  const res = await api.put('/asf/department/assign',params);
  return res?.data;
};