const createPublicEndpoint = require('../../_shared/publicEndpoint');

module.exports = createPublicEndpoint({
  name: "summary",
  category: "encyclopedia",
  desc: "Résumé Wikipédia d’une page.",
  params: [
  {
    "name": "title",
    "desc": "Titre de la page",
    "example": "Paris",
    "required": true
  }
],
  required: ["title"],
  url: input => `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(input.title.replace(/ /g,'_'))}`,
});
