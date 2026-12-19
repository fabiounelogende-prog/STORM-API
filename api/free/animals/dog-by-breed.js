const createPublicEndpoint = require('../../_shared/publicEndpoint');

module.exports = createPublicEndpoint({
  name: "dog-by-breed",
  category: "animals",
  desc: "Récupère une image aléatoire pour une race de chien.",
  params: [
  {
    "name": "breed",
    "desc": "Race de chien",
    "example": "retriever",
    "required": true
  }
],
  required: ["breed"],
  url: input => `https://dog.ceo/api/breed/${encodeURIComponent(input.breed.toLowerCase())}/images/random`,
});
