import createListSlice from './createListSlice.js';

const slice = createListSlice('dictionary');

export const { setList } = slice.actions;
export default slice.reducer;
