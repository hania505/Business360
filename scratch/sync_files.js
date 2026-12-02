const fs = require('fs');

console.log('Synchronizing index.html to Business360_Six_Sections_Mockup.html...');
fs.copyFileSync('index.html', 'Business360_Six_Sections_Mockup.html');

const h1 = fs.readFileSync('index.html', 'utf8');
const h2 = fs.readFileSync('Business360_Six_Sections_Mockup.html', 'utf8');

if (h1 === h2) {
  console.log('[SUCCESS] Files are 100% identical! Length:', h1.length);
} else {
  console.error('[FAIL] Files mismatch!');
  process.exit(1);
}
