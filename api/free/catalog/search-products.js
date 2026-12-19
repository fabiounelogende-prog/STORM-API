const createPublicEndpoint = require('../../_shared/publicEndpoint');

module.exports = createPublicEndpoint({
  name: "search-products",
  category: "catalog",
  desc: "Recherche des produits.",
  params: [
  {
    "name": "q",
    "desc": "Termes de recherche",
    "example": "Dune",
    "required": true
  }
],
  required: ["q"],
  url: 'https://dummyjson.com/products/search',
  query: input => ({q:input.q}),
});
