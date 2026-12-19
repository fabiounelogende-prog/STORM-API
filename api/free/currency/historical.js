const createPublicEndpoint = require('../../_shared/publicEndpoint');

module.exports = createPublicEndpoint({
  name: "historical",
  category: "currency",
  desc: "Récupère les taux de change à une date donnée.",
  params: [
  {
    "name": "date",
    "desc": "Date ISO",
    "example": "2025-01-01",
    "required": true
  },
  {
    "name": "base",
    "desc": "Devise de base",
    "example": "EUR",
    "required": false
  }
],
  required: ["date"],
  url: input => `https://api.frankfurter.dev/v1/${encodeURIComponent(input.date)}`,
  query: input => ({base:input.base||'EUR'}),
});
