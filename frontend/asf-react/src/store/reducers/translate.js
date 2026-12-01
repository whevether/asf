import createListSlice from './createListSlice.js';

const slice = createListSlice('translate');

export const { setList } = slice.actions;
export default slice.reducer;
