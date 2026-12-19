const createPublicEndpoint = require('../../_shared/publicEndpoint');

module.exports = createPublicEndpoint({
  name: "random-user",
  category: "users",
  desc: "Génère un profil utilisateur fictif.",
  params: [],
  required: [],
  url: 'https://randomuser.me/api/',
});
