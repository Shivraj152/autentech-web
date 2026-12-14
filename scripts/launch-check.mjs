import fs from 'node:fs';
import path from 'node:path';

const FORBIDDEN_PATTERNS = [
  '[PLACEHOLDER',
  '[BIO',
  '[ORIGIN',
  '[RETENTION',
  '[PAYMENT',
  '[JURISDICTION',
  '[LEGAL REVIEW',
  '[CONFIRM',
  '[REGISTERED NAME',
  '[WORKING HOURS',
  '[DATE]',
  '// CONFIRM',
];

const SCAN_DIRS = ['app', 'components', 'data', 'lib'];
let totalHits = 0;

function scanDir(dirPath) {
  if (!fs.existsSync(dirPath)) return;
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      scanDir(fullPath);
    } else if (/\.(tsx?|jsx?|json|css|md)$/.test(entry.name)) {
      const content = fs.readFileSync(fullPath, 'utf8');
      const lines = content.split('\n');

      lines.forEach((line, idx) => {
        for (const pattern of FORBIDDEN_PATTERNS) {
          if (line.includes(pattern)) {
            console.error(`[LAUNCH GATE HIT] ${fullPath}:${idx + 1} -> Found "${pattern}"`);
            totalHits++;
          }
        }
      });
    }
  }
}

console.log('--- AutenTech Content Freeze & Launch Gate (§25.2) ---');
for (const d of SCAN_DIRS) {
  scanDir(path.resolve(process.cwd(), d));
}

if (totalHits > 0) {
  console.error(`\n[BLOCKED BY CONTENT] Found ${totalHits} placeholder / confirmation markers.`);
  console.error('All items must be confirmed and markers removed before NEXT_PUBLIC_INDEXABLE=1.\n');
  process.exit(1);
} else {
  console.log('\n[SUCCESS] Zero launch placeholders found. Site is ready for indexing.\n');
  process.exit(0);
}
