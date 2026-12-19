const createPublicEndpoint = require('../../_shared/publicEndpoint');

module.exports = createPublicEndpoint({
  name: "random-fox",
  category: "animals",
  desc: "Récupère une image de renard aléatoire.",
  params: [],
  required: [],
  url: 'https://randomfox.ca/floof/',
});
