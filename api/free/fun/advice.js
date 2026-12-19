const createPublicEndpoint = require('../../_shared/publicEndpoint');

module.exports = createPublicEndpoint({
  name: "advice",
  category: "fun",
  desc: "Récupère un conseil aléatoire.",
  params: [],
  required: [],
  url: 'https://api.adviceslip.com/advice',
});
