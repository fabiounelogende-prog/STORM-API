const createPublicEndpoint = require('../../_shared/publicEndpoint');

module.exports = createPublicEndpoint({
  name: "random-page",
  category: "encyclopedia",
  desc: "Récupère le résumé d’une page Wikipédia aléatoire.",
  params: [],
  required: [],
  url: 'https://en.wikipedia.org/api/rest_v1/page/random/summary',
});
