const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const rssvIdx = html.indexOf('function renderSalesSubView');
console.log(html.substring(rssvIdx + 7000, rssvIdx + 12000));
