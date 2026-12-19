const createPublicEndpoint = require('../../_shared/publicEndpoint');

module.exports = createPublicEndpoint({
  name: "programming-joke",
  category: "fun",
  desc: "Récupère une blague de programmation en anglais.",
  params: [],
  required: [],
  url: 'https://v2.jokeapi.dev/joke/Programming',
  query: () => ({'safe-mode':true}),
});
