import createListSlice from './createListSlice.js';

const slice = createListSlice('menu');

export const { setList } = slice.actions;
export default slice.reducer;
