const createPublicEndpoint = require('../../_shared/publicEndpoint');

module.exports = createPublicEndpoint({
  name: "dog-breeds",
  category: "animals",
  desc: "Liste les races de chiens disponibles.",
  params: [],
  required: [],
  url: 'https://dog.ceo/api/breeds/list/all',
});
