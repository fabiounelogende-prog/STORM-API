const createPublicEndpoint = require('../../_shared/publicEndpoint');

module.exports = createPublicEndpoint({
  name: "move",
  category: "pokemon",
  desc: "Informations sur une attaque Pokémon.",
  params: [
  {
    "name": "name",
    "desc": "Nom ou terme de recherche",
    "example": "Paris",
    "required": true
  }
],
  required: ["name"],
  url: input => `https://pokeapi.co/api/v2/move/${encodeURIComponent(input.name.toLowerCase())}`,
});
