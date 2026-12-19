const createPublicEndpoint = require('../../_shared/publicEndpoint');

module.exports = createPublicEndpoint({
  name: "quotes",
  category: "catalog",
  desc: "Liste les citations de démonstration.",
  params: [],
  required: [],
  url: 'https://dummyjson.com/quotes',
});
