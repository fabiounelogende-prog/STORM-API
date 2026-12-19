const createPublicEndpoint = require('../../_shared/publicEndpoint');

module.exports = createPublicEndpoint({
  name: "air-quality",
  category: "weather",
  desc: "Qualité de l’air actuelle par coordonnées.",
  params: [
  {
    "name": "latitude",
    "desc": "Latitude entre -90 et 90",
    "example": "48.8566",
    "required": true
  },
  {
    "name": "longitude",
    "desc": "Longitude entre -180 et 180",
    "example": "2.3522",
    "required": true
  }
],
  required: ["latitude", "longitude"],
validate: input => {
  const latitude = Number(input.latitude);
  const longitude = Number(input.longitude);
  if (!Number.isFinite(latitude) || latitude < -90 || latitude > 90) return "latitude doit être comprise entre -90 et 90";
  if (!Number.isFinite(longitude) || longitude < -180 || longitude > 180) return "longitude doit être comprise entre -180 et 180";
},
  url: 'https://air-quality-api.open-meteo.com/v1/air-quality',
  query: input => ({latitude:input.latitude,longitude:input.longitude,current:'european_aqi,us_aqi,pm10,pm2_5,carbon_monoxide,nitrogen_dioxide,ozone',timezone:'auto'}),
});
