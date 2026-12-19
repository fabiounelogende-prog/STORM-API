const createPublicEndpoint = require('../../_shared/publicEndpoint');

module.exports = createPublicEndpoint({
  name: "search-users",
  category: "catalog",
  desc: "Recherche des utilisateurs de démonstration.",
  params: [
  {
    "name": "q",
    "desc": "Termes de recherche",
    "example": "Dune",
    "required": true
  }
],
  required: ["q"],
  url: 'https://dummyjson.com/users/search',
  query: input => ({q:input.q}),
});
