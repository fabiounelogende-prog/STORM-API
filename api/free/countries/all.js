const createPublicEndpoint = require('../../_shared/publicEndpoint');

module.exports = createPublicEndpoint({
  name: "all",
  category: "countries",
  desc: "Liste les pays et leurs informations principales.",
  params: [],
  required: [],
  url: 'https://restcountries.com/v3.1/all',
  query: () => ({fields:'name,capital,region,population,flags,cca2,cca3,currencies,languages'}),
});
