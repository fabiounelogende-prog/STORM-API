const createPublicEndpoint = require('../../_shared/publicEndpoint');

module.exports = createPublicEndpoint({
  name: "long-weekends",
  category: "calendar",
  desc: "Recherche les longs week-ends d’un pays pour une année.",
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
  url: input => `https://date.nager.at/api/v3/LongWeekend/${encodeURIComponent(input.year)}/${encodeURIComponent(input.countryCode)}`,
});
