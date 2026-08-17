const container = document.getElementById("pokemon-container");

let contador = 0;

document.addEventListener("click", async () => {

    contador++;

    const pokemonId = contador;

    try {

        const resposta = await fetch(
            `https://pokeapi.co/api/v2/pokemon/${pokemonId}`
        );

        const pokemon = await resposta.json();

        const divPokemon = document.createElement("div");

        divPokemon.classList.add("pokemon");

        if (contador % 2 === 0) {
            divPokemon.style.borderColor = "red";
        } else {
            divPokemon.style.borderColor = "blue";
        }

        const numero = document.createElement("div");

        numero.classList.add("numero");
        numero.textContent = `#${contador}`;

        const imagem = document.createElement("img");

        imagem.src = pokemon.sprites.front_default;
        imagem.alt = pokemon.name;

        const nome = document.createElement("div");

        nome.textContent = pokemon.name;

        divPokemon.appendChild(numero);
        divPokemon.appendChild(imagem);
        divPokemon.appendChild(nome);

        container.appendChild(divPokemon);

    } catch (erro) {

        console.error("Erro ao buscar Pokémon:", erro);

    }
});