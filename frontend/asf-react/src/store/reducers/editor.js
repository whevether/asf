import { createSlice } from '@reduxjs/toolkit';

const slice = createSlice({
  name: 'editor',
  initialState: { list: [], listTotal: 0 },
  reducers: {
    setTitles(state, { payload }) {
      if (payload) state.list = payload;
    },
    setList(state, { payload }) {
      if (!payload) return;
      state.list = payload.data;
      state.listTotal = payload.totalCount;
    },
  },
});

export const { setTitles, setList } = slice.actions;
export default slice.reducer;
