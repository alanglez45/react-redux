import { Pokemon, setPokemons, startLoading } from './pokemonSlice';
import { AppDispatch, RootState } from '../../store';


type PokemonApiResponse = {
    results: Pokemon[]
}

export const getPokemons = (page: number = 0) => {
    return async (dispatch: AppDispatch, getState: () => RootState) => {
        dispatch(startLoading());

        const url = `https://pokeapi.co/api/v2/pokemon?limit=10&offset=${page * 10}`;
        const response = await fetch(url);
        const data: PokemonApiResponse = await response.json();
        const pokemons = data.results;

        dispatch(setPokemons({
            pokemons,
            page: page + 1
        }));
    };
};

