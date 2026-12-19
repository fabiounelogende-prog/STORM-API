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

    let provider = 'inconnu';
    try {
      const endpointUrl = typeof url === 'function' ? url(input) : url;
      provider = new URL(endpointUrl).hostname;
      const response = await axios.get(endpointUrl, {
        params: query ? query(input) : undefined,
        timeout: 10000,
        headers: { 'User-Agent': 'Storm-API/1.0' }
      });
      return res.json({ status: true, data: response.data });
    } catch (error) {
      const upstreamStatus = error.response && error.response.status;
      const code = error.code;
      const timeout = code === 'ECONNABORTED' || code === 'ETIMEDOUT';
      let status = upstreamStatus ? 502 : 503;
      let message = 'Le fournisseur externe est temporairement indisponible';

      if (upstreamStatus === 400) {
        status = 400;
        message = 'Le fournisseur externe a rejeté les paramètres transmis';
      } else if (upstreamStatus === 404) {
        status = 404;
        message = 'Ressource introuvable auprès du fournisseur externe';
      } else if (upstreamStatus === 401 || upstreamStatus === 403) {
        message = 'Le fournisseur externe exige une autorisation ou refuse cette requête';
      } else if (upstreamStatus === 429) {
        status = 503;
        message = 'Limite de requêtes du fournisseur externe atteinte; réessayez plus tard';
      } else if (timeout) {
        status = 504;
        message = 'Le fournisseur externe n’a pas répondu dans le délai de 10 secondes';
      } else if (code === 'ENOTFOUND') {
        message = 'Le nom de domaine du fournisseur externe ne peut pas être résolu';
      } else if (code === 'ECONNREFUSED') {
        message = 'La connexion au fournisseur externe a été refusée';
      }

      return res.status(status).json({
        status: false,
        error: message,
        provider,
        retryable: status === 503 || status === 504 || upstreamStatus >= 500,
        ...(upstreamStatus ? { sourceStatus: upstreamStatus } : {}),
        ...(code ? { errorCode: code } : {})
      });
    }
  }

  return { meta, onStart };
}

module.exports = createPublicEndpoint;
