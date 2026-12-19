const createPublicEndpoint = require('../../_shared/publicEndpoint');

module.exports = createPublicEndpoint({
  name: "universities",
  category: "education",
  desc: "Recherche les universités d’un pays.",
  params: [
  {
    "name": "country",
    "desc": "Nom du pays en anglais",
    "example": "France",
    "required": true
  }
],
  required: ["country"],
  url: 'https://universities.hipolabs.com/search',
  query: input => ({country:input.country}),
});
