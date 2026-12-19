const createPublicEndpoint = require('../../_shared/publicEndpoint');

module.exports = createPublicEndpoint({
  name: "generation",
  category: "pokemon",
  desc: "Informations sur une génération Pokémon.",
  params: [
  {
    "name": "name",
    "desc": "Nom ou terme de recherche",
    "example": "Paris",
    "required": true
  }
],
  required: ["name"],
  url: input => `https://pokeapi.co/api/v2/generation/${encodeURIComponent(input.name.toLowerCase())}`,
});
