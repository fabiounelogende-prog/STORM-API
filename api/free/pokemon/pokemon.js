const createPublicEndpoint = require('../../_shared/publicEndpoint');

module.exports = createPublicEndpoint({
  name: "pokemon",
  category: "pokemon",
  desc: "Informations sur un Pokémon.",
  params: [
  {
    "name": "name",
    "desc": "Nom ou terme de recherche",
    "example": "Paris",
    "required": true
  }
],
  required: ["name"],
  url: input => `https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(input.name.toLowerCase())}`,
});
