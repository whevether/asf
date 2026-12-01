import createListSlice from './createListSlice.js';

const slice = createListSlice('permission');

export const { setList } = slice.actions;
export default slice.reducer;
