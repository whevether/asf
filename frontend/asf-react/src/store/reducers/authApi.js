import createListSlice from './createListSlice.js';

const slice = createListSlice('authApi');

export const { setList } = slice.actions;
export default slice.reducer;
