const createPublicEndpoint = require('../../_shared/publicEndpoint');

module.exports = createPublicEndpoint({
  name: "list",
  category: "pokemon",
  desc: "Liste les Pokémon avec pagination.",
  params: [],
  required: [],
  url: 'https://pokeapi.co/api/v2/pokemon',
});
