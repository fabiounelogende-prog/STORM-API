const createPublicEndpoint = require('../../_shared/publicEndpoint');

module.exports = createPublicEndpoint({
  name: "joke-category",
  category: "fun",
  desc: "Récupère une blague d’une catégorie JokeAPI.",
  params: [
  {
    "name": "category",
    "desc": "Catégorie de blague",
    "example": "Programming",
    "required": true
  }
],
  required: ["category"],
  url: input => `https://v2.jokeapi.dev/joke/${encodeURIComponent(input.category)}`,
  query: () => ({'safe-mode':true}),
});
