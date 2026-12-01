import createListSlice from './createListSlice.js';

const slice = createListSlice('account');

export const { setList } = slice.actions;
export default slice.reducer;
