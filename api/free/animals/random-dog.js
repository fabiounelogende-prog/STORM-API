const createPublicEndpoint = require('../../_shared/publicEndpoint');

module.exports = createPublicEndpoint({
  name: "random-dog",
  category: "animals",
  desc: "Récupère une image de chien aléatoire.",
  params: [],
  required: [],
  url: 'https://dog.ceo/api/breeds/image/random',
});
