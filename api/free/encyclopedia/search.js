const createPublicEndpoint = require('../../_shared/publicEndpoint');

module.exports = createPublicEndpoint({
  name: "search",
  category: "encyclopedia",
  desc: "Recherche des articles Wikipédia.",
  params: [
  {
    "name": "q",
    "desc": "Termes de recherche",
    "example": "Dune",
    "required": true
  }
],
  required: ["q"],
  url: 'https://en.wikipedia.org/w/api.php',
  query: input => ({action:'query',list:'search',srsearch:input.q,srlimit:10,format:'json',origin:'*'}),
});
