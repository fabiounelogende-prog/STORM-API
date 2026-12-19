const createPublicEndpoint = require('../../_shared/publicEndpoint');

module.exports = createPublicEndpoint({
  name: "public-holidays",
  category: "calendar",
  desc: "Liste les jours fériés d’un pays pour une année.",
  params: [
  {
    "name": "countryCode",
    "desc": "Code ISO du pays",
    "example": "FR",
    "required": true
  },
  {
    "name": "year",
    "desc": "Année",
    "example": "2026",
    "required": true
  }
],
  required: ["countryCode", "year"],
  url: input => `https://date.nager.at/api/v3/PublicHolidays/${encodeURIComponent(input.year)}/${encodeURIComponent(input.countryCode)}`,
});
