import { useEffect } from "react"
import { getPokemons } from "./store/slices/pokemon/thunks";
import { useAppDispatch, useAppSelector } from "./hooks/reduxHooks";

export default function PokemonApp() {

    const { isLoading, pokemons, page } = useAppSelector(state => state.pokemons);
    const dispatch = useAppDispatch();
    // console.log(pokemons)

    useEffect(() => {
        dispatch(getPokemons());
    }, [])

    const handleClick = () => {
        dispatch(getPokemons(page))
    }

    return (
        <>
            <h1>Pokemon APP</h1>
            <hr />
            <span>Loading: {isLoading ? 'true' : 'false'}</span>
            <ul>
                {
                    pokemons.map((pokemon, index) => (
                        <li key={index}>{pokemon.name}</li>
                    ))
                }
            </ul>

            <button onClick={handleClick}>Next Page</button>
        </>
    )
}
