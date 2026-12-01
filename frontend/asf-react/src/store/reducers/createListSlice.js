import { createSlice } from '@reduxjs/toolkit';

export default function createListSlice(name) {
  return createSlice({
    name,
    initialState: { list: [], listTotal: 0 },
    reducers: {
      setList(state, { payload }) {
        if (!payload) return;
        state.list = payload.data;
        state.listTotal = payload.totalCount;
      },
    },
  });
}
