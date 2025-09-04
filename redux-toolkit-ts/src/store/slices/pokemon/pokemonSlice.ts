import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export type Pokemon = {
    name: string,
    url: string
}

type PokemonState = {
    page: number,
    pokemons: Pokemon[],
    isLoading: boolean
}

const initialState: PokemonState = {
    page: 0,
    pokemons: [],
    isLoading: false
}

export const pokemonSlice = createSlice({
    name: 'pokemon',
    initialState,
    reducers: {
        startLoading: (state) => {
            state.isLoading = true;
        },
        setPokemons: (state, action: PayloadAction<{ pokemons: Pokemon[]; page: number }>) => {
            // no lleva isLoading porque su estado se maneja desde aqui, y no vendrá desde el payload
            state.isLoading = false
            // state.isLoading = action.payload.isLoading;
            state.page = action.payload.page;
            state.pokemons = action.payload.pokemons;
        }

    }
});
export const { startLoading, setPokemons } = pokemonSlice.actions;

