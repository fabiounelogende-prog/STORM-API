const createPublicEndpoint = require('../../_shared/publicEndpoint');

module.exports = createPublicEndpoint({
  name: "todo",
  category: "catalog",
  desc: "Récupère une tâche par identifiant.",
  params: [
  {
    "name": "id",
    "desc": "Identifiant",
    "example": "1",
    "required": true
  }
],
  required: ["id"],
  url: input => `https://dummyjson.com/todos/${encodeURIComponent(input.id)}`,
});
