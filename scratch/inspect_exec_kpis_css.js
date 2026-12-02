const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const idx = html.indexOf('.exec-sec-kpis {');
console.log(html.substring(idx - 100, idx + 400));
