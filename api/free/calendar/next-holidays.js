const createPublicEndpoint = require('../../_shared/publicEndpoint');

module.exports = createPublicEndpoint({
  name: "next-holidays",
  category: "calendar",
  desc: "Liste les prochains jours fériés d’un pays.",
  params: [
  {
    "name": "countryCode",
    "desc": "Code ISO du pays",
    "example": "FR",
    "required": true
  }
],
  required: ["countryCode"],
  url: input => `https://date.nager.at/api/v3/NextPublicHolidays/${encodeURIComponent(input.countryCode)}`,
});
