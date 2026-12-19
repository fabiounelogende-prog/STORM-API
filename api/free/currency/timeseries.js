const createPublicEndpoint = require('../../_shared/publicEndpoint');

module.exports = createPublicEndpoint({
  name: "timeseries",
  category: "currency",
  desc: "Récupère les taux sur une période.",
  params: [
  {
    "name": "start",
    "desc": "Date de début ISO",
    "example": "2025-01-01",
    "required": true
  },
  {
    "name": "end",
    "desc": "Date de fin ISO",
    "example": "2025-01-07",
    "required": true
  },
  {
    "name": "base",
    "desc": "Devise de base",
    "example": "EUR",
    "required": false
  }
],
  required: ["start", "end"],
  url: input => `https://api.frankfurter.dev/v1/${encodeURIComponent(input.start)}..${encodeURIComponent(input.end)}`,
  query: input => ({base:input.base||'EUR'}),
});
