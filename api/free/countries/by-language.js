const createPublicEndpoint = require('../../_shared/publicEndpoint');

module.exports = createPublicEndpoint({
  name: "by-language",
  category: "countries",
  desc: "Liste les pays parlant une langue.",
  params: [
  {
    "name": "language",
    "desc": "Langue ou code de langue",
    "example": "french",
    "required": true
  }
],
  required: ["language"],
  url: input => `https://restcountries.com/v3.1/lang/${encodeURIComponent(input.language)}`,
  query: () => ({fields:'name,capital,region,population,flags,cca2,cca3,languages'}),
});
