const createPublicEndpoint = require('../../_shared/publicEndpoint');

module.exports = createPublicEndpoint({
  name: "users",
  category: "catalog",
  desc: "Liste les utilisateurs de démonstration.",
  params: [],
  required: [],
  url: 'https://dummyjson.com/users',
});
