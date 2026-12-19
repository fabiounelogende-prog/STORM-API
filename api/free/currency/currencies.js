const createPublicEndpoint = require('../../_shared/publicEndpoint');

module.exports = createPublicEndpoint({
  name: "currencies",
  category: "currency",
  desc: "Liste les devises prises en charge.",
  params: [],
  required: [],
  url: 'https://api.frankfurter.dev/v1/currencies',
});
