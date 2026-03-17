const http = require('http');

const base = 'http://localhost:5000';

function get(path) {
  return new Promise((resolve, reject) => {
    const url = new URL(path, base);
    http.get(url, (res) => {
      let data = '';
      res.on('data', (ch) => (data += ch));
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, body: JSON.parse(data) });
        } catch (e) {
          resolve({ status: res.statusCode, body: data });
        }
      });
    }).on('error', reject);
  });
}

async function run() {
  console.log('Make sure server is running: node app.js\n');

  const r1 = await get('/tasks?page=1&limit=2');
  console.log('1. GET /tasks?page=1&limit=2');
  console.log('   Status:', r1.status);
  const isObject = r1.body && typeof r1.body === 'object' && !Array.isArray(r1.body);
  const hasTasks = isObject && Array.isArray(r1.body.tasks);
  const hasPagination = isObject && 'total' in r1.body && 'page' in r1.body && 'limit' in r1.body;
  console.log('   Response is object (not array):', isObject);
  console.log('   Has "tasks" array:', hasTasks);
  console.log('   Has pagination (total, page, limit):', hasPagination);
  if (hasTasks) {
    console.log('   tasks.length:', r1.body.tasks.length, '| total:', r1.body.total, '| limit:', r1.body.limit);
  }
  if (!isObject || !hasTasks) {
    console.log('   RAW body:', JSON.stringify(r1.body).slice(0, 200));
  }
  console.log('');

  const r2 = await get('/tasks?search=node');
  console.log('2. GET /tasks?search=node');
  console.log('   Status:', r2.status);
  if (r2.body && r2.body.tasks) {
    console.log('   tasks returned:', r2.body.tasks.length, '| total:', r2.body.total);
  }
  console.log('');

  if (r1.status !== 200) {
    console.log('Server not responding correctly. Is it running on port 5000?');
    process.exit(1);
  }
  if (isObject && hasTasks && hasPagination) {
    console.log('Pagination and search endpoint are working.');
  } else {
    console.log('Expected response shape: { tasks: [], total, page, limit, totalPages }');
  }
}

run().catch((err) => {
  console.error('Error:', err.message);
  console.log('Is the server running? Start it with: node app.js');
  process.exit(1);
});
