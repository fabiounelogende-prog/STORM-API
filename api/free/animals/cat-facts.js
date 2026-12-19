const createPublicEndpoint = require('../../_shared/publicEndpoint');

module.exports = createPublicEndpoint({
  name: "cat-facts",
  category: "animals",
  desc: "Récupère plusieurs faits sur les chats.",
  params: [],
  required: [],
  url: 'https://catfact.ninja/facts',
});
