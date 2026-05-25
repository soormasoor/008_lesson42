"use strict";
async function getPokemon(name) {
  try {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);

    if (!response.ok) {
      throw new ReferenceError(`PokeMon not found.
-----------------------------`);
    }

    const data = await response.json();

    console.log("Name:::", data.name);
    console.log("Height:::", data.height);
    console.log("Weight:::", data.weight);

    const abilities = data.abilities.map(({ ability }) => ability.name);
    console.log("Abilities:::", abilities);

    const types = data.types.map(({ type }) => type.name);
    console.log("Types:::", types);

    console.log("-----------------------------");

    return {
      name: data.name,
      height: data.height,
      weight: data.weight,
      abilities,
      types,
    };
  } catch (e) {
    console.log(e.message);
    return null;
  }
}

// getPokemon("pikachu");
// getPokemon("torchic");
// getPokemon("oddish");

const pokemons = Promise.all([
  getPokemon("pikachu"),
  getPokemon("torchic"),
  getPokemon("oddish"),
]);
