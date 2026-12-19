const createPublicEndpoint = require('../../_shared/publicEndpoint');

module.exports = createPublicEndpoint({
  name: "post",
  category: "catalog",
  desc: "Récupère une publication par identifiant.",
  params: [
  {
    "name": "id",
    "desc": "Identifiant",
    "example": "1",
    "required": true
  }
],
  required: ["id"],
  url: input => `https://dummyjson.com/posts/${encodeURIComponent(input.id)}`,
});
