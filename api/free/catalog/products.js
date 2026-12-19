const createPublicEndpoint = require('../../_shared/publicEndpoint');

module.exports = createPublicEndpoint({
  name: "products",
  category: "catalog",
  desc: "Liste les produits de démonstration.",
  params: [],
  required: [],
  url: 'https://dummyjson.com/products',
});
