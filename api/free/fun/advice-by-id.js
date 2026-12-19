const createPublicEndpoint = require('../../_shared/publicEndpoint');

module.exports = createPublicEndpoint({
  name: "advice-by-id",
  category: "fun",
  desc: "Récupère un conseil par son identifiant.",
  params: [
  {
    "name": "id",
    "desc": "Identifiant",
    "example": "1",
    "required": true
  }
],
  required: ["id"],
  url: input => `https://api.adviceslip.com/advice/${encodeURIComponent(input.id)}`,
});
