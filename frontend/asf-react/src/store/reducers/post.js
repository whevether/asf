import createListSlice from './createListSlice.js';

const slice = createListSlice('post');

export const { setList } = slice.actions;
export default slice.reducer;
