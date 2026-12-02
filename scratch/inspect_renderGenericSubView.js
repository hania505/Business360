const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const rgsIdx = html.indexOf('function renderGenericSubView');
console.log(html.substring(rgsIdx, rgsIdx + 2500));
