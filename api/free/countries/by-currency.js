const createPublicEndpoint = require('../../_shared/publicEndpoint');

module.exports = createPublicEndpoint({
  name: "by-currency",
  category: "countries",
  desc: "Liste les pays utilisant une devise.",
  params: [
  {
    "name": "currency",
    "desc": "Code de devise",
    "example": "EUR",
    "required": true
  }
],
  required: ["currency"],
  url: input => `https://restcountries.com/v3.1/currency/${encodeURIComponent(input.currency)}`,
  query: () => ({fields:'name,capital,region,population,flags,cca2,cca3,currencies'}),
});
