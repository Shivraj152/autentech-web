import http from 'node:http';

const BASE_URL = process.env.TEST_HOST || 'http://localhost:3100';

const OG_PATHS = [
  '/opengraph-image',
  '/services/ai-automation/opengraph-image',
  '/services/software-engineering/opengraph-image',
  '/services/cloud-operations/opengraph-image',
  '/services/data-analytics/opengraph-image',
  '/services/strategy-growth/opengraph-image',
];

async function checkUrl(path) {
  const url = `${BASE_URL}${path}`;
  const start = performance.now();

  try {
    const res = await fetch(url);
    const duration = performance.now() - start;
    const buffer = await res.arrayBuffer();
    const sizeKb = buffer.byteLength / 1024;
    const contentType = res.headers.get('content-type');

    console.log(`[OG CHECK] ${path} -> Status: ${res.status} | Type: ${contentType} | Size: ${sizeKb.toFixed(1)} kB | Time: ${duration.toFixed(0)} ms`);

    if (res.status !== 200) throw new Error(`Expected 200, got ${res.status}`);
    if (!contentType?.includes('image/png')) throw new Error(`Expected image/png, got ${contentType}`);
    if (sizeKb > 300) throw new Error(`Size exceeds 300 kB limit: ${sizeKb} kB`);
    if (duration > 1500) throw new Error(`Response time exceeds 1.5s: ${duration} ms`);

    return true;
  } catch (err) {
    console.error(`[OG ERROR] ${path}: ${err.message}`);
    return false;
  }
}

async function main() {
  console.log(`--- Checking OG Images against ${BASE_URL} (§24.1) ---`);
  let allPass = true;
  for (const p of OG_PATHS) {
    const ok = await checkUrl(p);
    if (!ok) allPass = false;
  }

  if (!allPass) {
    console.error('\nOG check failed.');
    process.exit(1);
  }
  console.log('\nAll OG images passed verification.\n');
}

main();
