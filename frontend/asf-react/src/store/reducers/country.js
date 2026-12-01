import createListSlice from './createListSlice.js';

const slice = createListSlice('country');

export const { setList } = slice.actions;
export default slice.reducer;
