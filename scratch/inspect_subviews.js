const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

console.log('--- switchSubview search ---');
const swMatch = html.match(/function switchSubview[\s\S]*?\}/);
console.log(swMatch ? swMatch[0] : 'not found');

console.log('--- openModule search ---');
const omMatch = html.match(/function openModule[\s\S]*?\}/);
console.log(omMatch ? omMatch[0] : 'not found');

// Let's find IDs matching subview or container
const ids = [...html.matchAll(/id="([^"]+)"/g)].map(m => m[1]);
console.log('IDs containing view, sub, sales or deck:', ids.filter(id => /view|sub|sales|deck/i.test(id)));
