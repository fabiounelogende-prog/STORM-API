const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..', 'api', 'free');

function findEndpoints(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) return findEndpoints(file);
    return entry.isFile() && entry.name.endsWith('.js') ? [file] : [];
  });
}

async function checkEndpoint(file) {
  const endpoint = require(file);
  const query = Object.fromEntries(
    (endpoint.meta.params || [])
      .filter(param => param.example !== undefined && param.example !== '')
      .map(param => [param.name, param.example])
  );
  const response = {
    statusCode: 200,
    body: undefined,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(body) {
      this.body = body;
      return this;
    }
  };

  await endpoint.onStart({ req: { query }, res: response });
  if (response.statusCode < 200 || response.statusCode >= 300 || response.body?.status !== true) {
    throw new Error(JSON.stringify({
      statusCode: response.statusCode,
      provider: response.body?.provider,
      sourceStatus: response.body?.sourceStatus,
      errorCode: response.body?.errorCode,
      error: response.body?.error || 'Le fournisseur a renvoyé une réponse invalide'
    }));
  }
}

async function main() {
  const files = findEndpoints(root);
  const failures = [];
  let next = 0;

  async function worker() {
    while (next < files.length) {
      const file = files[next++];
      try {
        await checkEndpoint(file);
        console.log(`OK ${path.relative(root, file)}`);
      } catch (error) {
        failures.push({ file, message: error.message });
        console.error(`FAIL ${path.relative(root, file)}: ${error.message}`);
      }
    }
  }

  await Promise.all(Array.from({ length: Math.min(4, files.length) }, worker));
  console.log(`Checked ${files.length} endpoints; ${failures.length} failed.`);
  if (failures.length) process.exitCode = 1;
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
