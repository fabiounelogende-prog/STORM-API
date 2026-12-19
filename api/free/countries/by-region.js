const createPublicEndpoint = require('../../_shared/publicEndpoint');

module.exports = createPublicEndpoint({
  name: "by-region",
  category: "countries",
  desc: "Liste les pays d’une région.",
  params: [
  {
    "name": "region",
    "desc": "Nom de la région",
    "example": "Europe",
    "required": true
  }
],
  required: ["region"],
  url: input => `https://restcountries.com/v3.1/region/${encodeURIComponent(input.region)}`,
  query: () => ({fields:'name,capital,region,population,flags,cca2,cca3'}),
});
