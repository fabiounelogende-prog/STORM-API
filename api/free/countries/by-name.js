const createPublicEndpoint = require('../../_shared/publicEndpoint');

module.exports = createPublicEndpoint({
  name: "by-name",
  category: "countries",
  desc: "Recherche un pays par son nom.",
  params: [
  {
    "name": "name",
    "desc": "Nom ou terme de recherche",
    "example": "Paris",
    "required": true
  }
],
  required: ["name"],
  url: input => `https://restcountries.com/v3.1/name/${encodeURIComponent(input.name)}`,
  query: () => ({fields:'name,capital,region,population,flags,cca2,cca3,currencies,languages'}),
});
