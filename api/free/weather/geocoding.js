const createPublicEndpoint = require('../../_shared/publicEndpoint');

module.exports = createPublicEndpoint({
  name: "geocoding",
  category: "weather",
  desc: "Recherche les coordonnées d’une ville.",
  params: [
  {
    "name": "name",
    "desc": "Nom ou terme de recherche",
    "example": "Paris",
    "required": true
  }
],
  required: ["name"],
  url: 'https://geocoding-api.open-meteo.com/v1/search',
  query: input => ({name:input.name,count:10,language:'fr',format:'json'}),
});
