const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const matches = [...html.matchAll(/\{\s*id:\s*['"]assistant['"][^}]*\}/g)];
console.log('Assistant matches in nav menus:', matches.map(m => m[0]));
