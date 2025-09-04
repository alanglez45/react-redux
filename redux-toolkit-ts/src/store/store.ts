import { configureStore } from '@reduxjs/toolkit'
import { pokemonSlice } from './slices/pokemon/pokemonSlice';
import { counterSlice } from './slices/counter/counterSlice';

export const store = configureStore({
    reducer: {
        counter: counterSlice.reducer,
        pokemons: pokemonSlice.reducer
    }
});


export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export type AppStore = typeof store;


