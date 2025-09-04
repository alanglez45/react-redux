import { setPokemons, startLoading } from '../pokemon/pokemonSlice';


// getPokemons is the "thunk action creator"
export function getPokemons(page = 0) {
    // fetchPokemons is the "thunk function"
    return async function fetchPokemons(dispatch, getState) {
        dispatch(startLoading());

        const url = `https://pokeapi.co/api/v2/pokemon?limit=10&offset=${page * 10}`
        const response = await fetch(url);
        const data = await response.json();
        const pokemons = data.results;
        // console.log(pokemons)
        dispatch(setPokemons({
            pokemons,
            page: page + 1
        }))

    }
}