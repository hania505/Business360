const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const lmcIdx = html.indexOf('.living-module-card');
console.log(html.substring(lmcIdx, lmcIdx + 1500));
