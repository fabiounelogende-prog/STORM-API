const createPublicEndpoint = require('../../_shared/publicEndpoint');

module.exports = createPublicEndpoint({
  name: "random-users",
  category: "users",
  desc: "Génère plusieurs profils fictifs (maximum 20).",
  params: [
  {
    "name": "count",
    "desc": "Nombre de profils",
    "example": "5",
    "required": false
  }
],
  required: [],
validate: input => {
  if (input.count !== undefined && (!Number.isInteger(Number(input.count)) || Number(input.count) < 1 || Number(input.count) > 20)) {
    return "count doit être un nombre entier entre 1 et 20";
  }
},
  url: 'https://randomuser.me/api/',
  query: input => ({results:Math.max(1,Math.min(20,parseInt(input.count,10)||5))}),
});
