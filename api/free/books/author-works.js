const createPublicEndpoint = require('../../_shared/publicEndpoint');

module.exports = createPublicEndpoint({
  name: "author-works",
  category: "books",
  desc: "Liste les œuvres d’un auteur Open Library.",
  params: [
  {
    "name": "authorId",
    "desc": "Identifiant Open Library",
    "example": "OL26320A",
    "required": true
  }
],
  required: ["authorId"],
  url: input => `https://openlibrary.org/authors/${encodeURIComponent(input.authorId)}/works.json`,
  query: () => ({limit:20}),
});
