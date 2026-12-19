const createPublicEndpoint = require('../../_shared/publicEndpoint');

module.exports = createPublicEndpoint({
  name: "recipes",
  category: "catalog",
  desc: "Liste les recettes de démonstration.",
  params: [],
  required: [],
  url: 'https://dummyjson.com/recipes',
});
