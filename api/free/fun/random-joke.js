const createPublicEndpoint = require('../../_shared/publicEndpoint');

module.exports = createPublicEndpoint({
  name: "random-joke",
  category: "fun",
  desc: "Récupère une blague aléatoire tout public.",
  params: [],
  required: [],
  url: 'https://v2.jokeapi.dev/joke/Any',
  query: () => ({type:'single','safe-mode':true}),
});
