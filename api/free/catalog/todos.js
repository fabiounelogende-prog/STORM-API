const createPublicEndpoint = require('../../_shared/publicEndpoint');

module.exports = createPublicEndpoint({
  name: "todos",
  category: "catalog",
  desc: "Liste les tâches de démonstration.",
  params: [],
  required: [],
  url: 'https://dummyjson.com/todos',
});
