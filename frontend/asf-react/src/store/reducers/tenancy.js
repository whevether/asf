import createListSlice from './createListSlice.js';

const slice = createListSlice('tenancy');

export const { setList } = slice.actions;
export default slice.reducer;
