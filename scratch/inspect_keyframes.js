const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const kfMatches = html.match(/@keyframes[^{]*\{[\s\S]*?\}/g);
console.log('Keyframes found:', kfMatches);
