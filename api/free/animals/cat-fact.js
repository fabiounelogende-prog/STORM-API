const createPublicEndpoint = require('../../_shared/publicEndpoint');

module.exports = createPublicEndpoint({
  name: "cat-fact",
  category: "animals",
  desc: "Récupère un fait aléatoire sur les chats.",
  params: [],
  required: [],
  url: 'https://catfact.ninja/fact',
});
