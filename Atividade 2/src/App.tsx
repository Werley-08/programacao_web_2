import './App.css'
import { useState } from "react";

function App() {

  const [pokemonId, setPokemonId] = useState(1);

  const pokemon = {
    id: pokemonId,
    name: "Pokémon " + pokemonId,
    image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemonId}.png`
  };

  function trocarPokemon() {
    setPokemonId(pokemonId + 1);
  }

  return (
    <div className="app">
      <h1>Pokémon Aleatório</h1>

      <div className="pokemon">
        <h2>{pokemon.name}</h2>

        <img
          src={pokemon.image}
          alt={pokemon.name}
        />

        <p>Número: #{pokemon.id}</p>

        <button onClick={trocarPokemon}>
          Próximo Pokémon
        </button>
      </div>
    </div>
  )
}

export default App