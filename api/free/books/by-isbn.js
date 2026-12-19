const createPublicEndpoint = require('../../_shared/publicEndpoint');

module.exports = createPublicEndpoint({
  name: "by-isbn",
  category: "books",
  desc: "Recherche un livre par ISBN.",
  params: [
  {
    "name": "isbn",
    "desc": "ISBN du livre",
    "example": "9780441172719",
    "required": true
  }
],
  required: ["isbn"],
  url: input => `https://openlibrary.org/isbn/${encodeURIComponent(input.isbn)}.json`,
});
