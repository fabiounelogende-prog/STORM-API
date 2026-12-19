const createPublicEndpoint = require('../../_shared/publicEndpoint');

module.exports = createPublicEndpoint({
  name: "posts",
  category: "catalog",
  desc: "Liste les publications de démonstration.",
  params: [],
  required: [],
  url: 'https://dummyjson.com/posts',
});
