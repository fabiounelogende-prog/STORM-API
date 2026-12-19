const createPublicEndpoint = require('../../_shared/publicEndpoint');

module.exports = createPublicEndpoint({
  name: "comments",
  category: "catalog",
  desc: "Liste les commentaires de démonstration.",
  params: [],
  required: [],
  url: 'https://dummyjson.com/comments',
});
