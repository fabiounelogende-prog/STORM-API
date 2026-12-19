const createPublicEndpoint = require('../../_shared/publicEndpoint');

module.exports = createPublicEndpoint({
  name: "ability",
  category: "pokemon",
  desc: "Informations sur une capacité Pokémon.",
  params: [
  {
    "name": "name",
    "desc": "Nom ou terme de recherche",
    "example": "Paris",
    "required": true
  }
],
  required: ["name"],
  url: input => `https://pokeapi.co/api/v2/ability/${encodeURIComponent(input.name.toLowerCase())}`,
});
