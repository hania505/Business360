const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const skcIdx = html.indexOf('function setKpiCard');
console.log(html.substring(skcIdx, skcIdx + 1000));
