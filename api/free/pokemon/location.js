const createPublicEndpoint = require('../../_shared/publicEndpoint');

module.exports = createPublicEndpoint({
  name: "location",
  category: "pokemon",
  desc: "Informations sur un lieu Pokémon.",
  params: [
  {
    "name": "name",
    "desc": "Nom ou terme de recherche",
    "example": "Paris",
    "required": true
  }
],
  required: ["name"],
  url: input => `https://pokeapi.co/api/v2/location/${encodeURIComponent(input.name.toLowerCase())}`,
});
