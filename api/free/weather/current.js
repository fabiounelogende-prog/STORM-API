const createPublicEndpoint = require('../../_shared/publicEndpoint');

module.exports = createPublicEndpoint({
  name: "current",
  category: "weather",
  desc: "Météo actuelle par coordonnées, sans clé API.",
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
  url: 'https://api.open-meteo.com/v1/forecast',
  query: input => ({latitude:input.latitude,longitude:input.longitude,current:'temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m',timezone:'auto'}),
});
