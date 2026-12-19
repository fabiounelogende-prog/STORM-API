const axios = require('axios');

function createPublicEndpoint({ name, category, desc, params = [], required = [], url, query, validate }) {
  const meta = {
    name,
    desc,
    method: 'get',
    category,
    params: params.map(param => ({
      name: param.name,
      desc: param.desc,
      example: param.example,
      required: required.includes(param.name)
    }))
  };

  async function onStart({ req, res }) {
    const input = req.query || {};
    const missing = required.filter(key => {
      const value = input[key];
      return value === undefined || value === null || String(value).trim() === '';
    });

    if (missing.length) {
      return res.status(400).json({
        status: false,
        error: `Paramètre(s) requis : ${missing.join(', ')}`
      });
    }

    const validationError = validate && validate(input);
    if (validationError) {
      return res.status(400).json({ status: false, error: validationError });
    }

    try {
      const response = await axios.get(url(input), {
        params: query ? query(input) : undefined,
        timeout: 10000,
        headers: { 'User-Agent': 'Storm-API/1.0' }
      });
      return res.json({ status: true, data: response.data });
    } catch (error) {
      const upstreamStatus = error.response && error.response.status;
      const status = upstreamStatus === 404 ? 404 : upstreamStatus === 400 ? 400 : upstreamStatus === 429 ? 503 : 502;
      const message = upstreamStatus === 404
        ? 'Ressource introuvable auprès du service externe'
        : upstreamStatus === 429
          ? 'Limite de requêtes du service externe atteinte'
          : 'Le service externe est temporairement indisponible';

      return res.status(status).json({
        status: false,
        error: message,
        ...(upstreamStatus ? { sourceStatus: upstreamStatus } : {})
      });
    }
  }

  return { meta, onStart };
}

module.exports = createPublicEndpoint;
