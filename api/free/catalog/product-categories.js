const createPublicEndpoint = require('../../_shared/publicEndpoint');

module.exports = createPublicEndpoint({
  name: "product-categories",
  category: "catalog",
  desc: "Liste les catégories de produits.",
  params: [],
  required: [],
  url: 'https://dummyjson.com/products/category-list',
});
