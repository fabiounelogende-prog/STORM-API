const createPublicEndpoint = require('../../_shared/publicEndpoint');

module.exports = createPublicEndpoint({
  name: "latest",
  category: "currency",
  desc: "Récupère les taux de change récents.",
  params: [
  {
    "name": "base",
    "desc": "Devise de base",
    "example": "EUR",
    "required": false
  },
  {
    "name": "symbols",
    "desc": "Devises cibles, séparées par une virgule",
    "example": "USD,GBP",
    "required": false
  }
],
  required: [],
  url: 'https://api.frankfurter.dev/v1/latest',
  query: input => ({base:input.base||'EUR',...(input.symbols?{symbols:input.symbols}:{})}),
});
