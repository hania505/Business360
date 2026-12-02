const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const sIdx = html.indexOf('id="sec-sales"');
const eIdx = html.indexOf('id="sec-projects"');
console.log('sec-sales content:');
console.log(html.substring(sIdx, eIdx));
