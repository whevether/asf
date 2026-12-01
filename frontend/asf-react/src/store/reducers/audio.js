import createListSlice from './createListSlice.js';

const slice = createListSlice('audio');

export const { setList } = slice.actions;
export default slice.reducer;
