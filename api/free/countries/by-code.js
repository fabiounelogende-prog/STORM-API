const createPublicEndpoint = require('../../_shared/publicEndpoint');

module.exports = createPublicEndpoint({
  name: "by-code",
  category: "countries",
  desc: "Recherche un pays par code ISO alpha-2 ou alpha-3.",
  params: [
  {
    "name": "code",
    "desc": "Code ISO du pays",
    "example": "FR",
    "required": true
  }
],
  required: ["code"],
  url: input => `https://restcountries.com/v3.1/alpha/${encodeURIComponent(input.code)}`,
  query: () => ({fields:'name,capital,region,population,flags,cca2,cca3,currencies,languages'}),
});
