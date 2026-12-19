const createPublicEndpoint = require('../../_shared/publicEndpoint');

module.exports = createPublicEndpoint({
  name: "supported-countries",
  category: "calendar",
  desc: "Liste les pays pris en charge par l’API des jours fériés.",
  params: [],
  required: [],
  url: 'https://date.nager.at/api/v3/AvailableCountries',
});
