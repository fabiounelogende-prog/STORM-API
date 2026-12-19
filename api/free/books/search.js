const createPublicEndpoint = require('../../_shared/publicEndpoint');

module.exports = createPublicEndpoint({
  name: "search",
  category: "books",
  desc: "Recherche des livres dans Open Library.",
  params: [
  {
    "name": "q",
    "desc": "Termes de recherche",
    "example": "Dune",
    "required": true
  }
],
  required: ["q"],
  url: 'https://openlibrary.org/search.json',
  query: input => ({q:input.q,limit:20}),
});
