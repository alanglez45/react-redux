import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { getPokemons } from "./thunks";

export default function PokemonApp() {

    const dispatch = useDispatch();
    const { isLoading, pokemons, page } = useSelector(state => state.pokemons);


    useEffect(() => {
        dispatch(getPokemons());
    }, [])

    const handleClick = () => {
        console.log('click')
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
