const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const omIdx = html.indexOf('function openModule(');
console.log(html.substring(omIdx + 1500, omIdx + 4500));
