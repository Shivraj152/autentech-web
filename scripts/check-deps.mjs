import fs from 'node:fs';
import path from 'node:path';

function getPkgVersion(pkgName) {
  try {
    const pkgPath = path.resolve(process.cwd(), 'node_modules', pkgName, 'package.json');
    if (fs.existsSync(pkgPath)) {
      const data = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
      return data.version;
    }
  } catch (e) {
    // fallback to package.json
  }

  try {
    const rootPkg = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), 'package.json'), 'utf8'));
    const ver = rootPkg.dependencies?.[pkgName] || rootPkg.devDependencies?.[pkgName];
    return ver ? ver.replace(/^[\^~]/, '') : null;
  } catch (e) {
    return null;
  }
}

function getMajor(version) {
  if (!version) return null;
  const parts = version.replace(/^[\^~]/, '').split('.');
  return parseInt(parts[0], 10);
}

function getMinor(version) {
  if (!version) return null;
  const parts = version.replace(/^[\^~]/, '').split('.');
  return parseInt(parts[1], 10);
}

console.log('--- AutenTech Dependency Drift Guard (§3.2) ---');

const reactVer = getPkgVersion('react');
const reactMajor = getMajor(reactVer);
const r3fVer = getPkgVersion('@react-three/fiber');
const r3fMajor = getMajor(r3fVer);
const dreiVer = getPkgVersion('@react-three/drei');
const dreiMajor = getMajor(dreiVer);
const postprocVer = getPkgVersion('@react-three/postprocessing');
const postprocMajor = getMajor(postprocVer);
const threeVer = getPkgVersion('three');
const typesThreeVer = getPkgVersion('@types/three');

console.log(`Installed React: ${reactVer} (Major: ${reactMajor})`);
console.log(`Installed @react-three/fiber: ${r3fVer} (Major: ${r3fMajor})`);
console.log(`Installed @react-three/drei: ${dreiVer} (Major: ${dreiMajor})`);
console.log(`Installed @react-three/postprocessing: ${postprocVer} (Major: ${postprocMajor})`);
console.log(`Installed three: ${threeVer} | @types/three: ${typesThreeVer}`);

let hasErrors = false;

if (reactMajor === 19) {
  if (r3fMajor !== 9) {
    console.error(`[ERROR] React 19 requires @react-three/fiber major 9.x, found ${r3fVer}`);
    hasErrors = true;
  }
  if (dreiMajor !== 10) {
    console.error(`[ERROR] React 19 requires @react-three/drei major 10.x, found ${dreiVer}`);
    hasErrors = true;
  }
  if (postprocMajor !== 3) {
    console.error(`[ERROR] React 19 requires @react-three/postprocessing major 3.x, found ${postprocVer}`);
    hasErrors = true;
  }
} else if (reactMajor === 18) {
  if (r3fMajor !== 8) {
    console.error(`[ERROR] React 18 requires @react-three/fiber major 8.x, found ${r3fVer}`);
    hasErrors = true;
  }
  if (dreiMajor !== 9) {
    console.error(`[ERROR] React 18 requires @react-three/drei major 9.x, found ${dreiVer}`);
    hasErrors = true;
  }
  if (postprocMajor !== 2) {
    console.error(`[ERROR] React 18 requires @react-three/postprocessing major 2.x, found ${postprocVer}`);
    hasErrors = true;
  }
} else {
  console.error(`[ERROR] Unsupported React major version: ${reactMajor}. Supported: 18 or 19.`);
  hasErrors = true;
}

if (threeVer && typesThreeVer) {
  const threeMinor = getMinor(threeVer);
  const typesThreeMinor = getMinor(typesThreeVer);
  if (threeMinor !== typesThreeMinor) {
    console.error(`[ERROR] three minor (${threeMinor}) and @types/three minor (${typesThreeMinor}) disagree.`);
    hasErrors = true;
  }
}

if (hasErrors) {
  console.error('\nFix order per §3.2:');
  console.error('1. Align R3F, drei, postprocessing majors with React.');
  console.error('2. Upgrade lagging package to newest release.');
  console.error('3. Pin React/Next if needed or use package overrides.');
  process.exit(1);
}

console.log('[SUCCESS] Dependencies match §3.2 version matrix perfectly.\n');
process.exit(0);
