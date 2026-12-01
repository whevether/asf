import createListSlice from './createListSlice.js';

const slice = createListSlice('role');

export const { setList } = slice.actions;
export default slice.reducer;
