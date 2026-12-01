import { createSlice } from '@reduxjs/toolkit';

const slice = createSlice({
  name: 'member',
  initialState: {
    list: [],
    listTotal: 0,
    albumList: [],
    albumTotal: 0,
    trendsList: [],
    trendsTotal: 0,
    socializeList: [],
    socizlizeTotal: 0,
    tagsList: [],
    tagsTotal: 0,
  },
  reducers: {
    setList(state, { payload }) {
      if (!payload) return;
      state.list = payload.data;
      state.listTotal = payload.totalCount;
    },
    setAlbumList(state, { payload }) {
      if (!payload) return;
      state.albumList = payload.data;
      state.albumTotal = payload.totalCount;
    },
    setTrendsList(state, { payload }) {
      if (!payload) return;
      state.trendsList = payload.data;
      state.trendsTotal = payload.totalCount;
    },
    setSocializeList(state, { payload }) {
      if (!payload) return;
      state.socializeList = payload.data;
      state.socizlizeTotal = payload.totalCount;
    },
    setTagsList(state, { payload }) {
      if (!payload) return;
      state.tagsList = payload.data;
      state.tagsTotal = payload.totalCount;
    },
  },
});

export const { setList, setAlbumList, setTrendsList, setSocializeList, setTagsList } = slice.actions;
export default slice.reducer;
