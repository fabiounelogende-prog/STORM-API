const createPublicEndpoint = require('../../_shared/publicEndpoint');

module.exports = createPublicEndpoint({
  name: "forecast",
  category: "weather",
  desc: "Prévisions météo quotidiennes par coordonnées.",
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
  },
  {
    "name": "days",
    "desc": "Nombre de jours entre 1 et 16",
    "example": "7",
    "required": false
  }
],
  required: ["latitude", "longitude"],
validate: input => {
  const latitude = Number(input.latitude);
  const longitude = Number(input.longitude);
  if (!Number.isFinite(latitude) || latitude < -90 || latitude > 90) return "latitude doit être comprise entre -90 et 90";
  if (!Number.isFinite(longitude) || longitude < -180 || longitude > 180) return "longitude doit être comprise entre -180 et 180";
  if (input.days !== undefined && (!Number.isInteger(Number(input.days)) || Number(input.days) < 1 || Number(input.days) > 16)) {
    return "days doit être un nombre entier entre 1 et 16";
  }
},
  url: 'https://api.open-meteo.com/v1/forecast',
  query: input => ({latitude:input.latitude,longitude:input.longitude,daily:'weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,wind_speed_10m_max',forecast_days:Math.max(1,Math.min(16,parseInt(input.days,10)||7)),timezone:'auto'}),
});
