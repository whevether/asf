import { createSlice } from '@reduxjs/toolkit';

const slice = createSlice({
  name: 'common',
  initialState: {
    data: null,
    tenancyList: null,
    countryList: [],
    collapsed: false,
    loading: false,
    theme: 'light',
  },
  reducers: {
    setUserData(state, { payload }) {
      state.data = payload;
    },
    setLoading(state, { payload }) {
      state.loading = payload;
    },
    setThemePreference(state, { payload }) {
      state.theme = payload;
    },
    setTenancyList(state, { payload }) {
      state.tenancyList = payload;
    },
    setCountryList(state, { payload }) {
      state.countryList = payload;
    },
  },
});

export const { setUserData, setLoading, setThemePreference, setTenancyList, setCountryList } = slice.actions;
export default slice.reducer;
