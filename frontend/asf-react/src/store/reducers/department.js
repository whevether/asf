import createListSlice from './createListSlice.js';

const slice = createListSlice('department');

export const { setList } = slice.actions;
export default slice.reducer;
