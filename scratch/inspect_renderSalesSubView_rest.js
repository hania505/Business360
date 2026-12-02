const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const rssvIdx = html.indexOf('function renderSalesSubView');
console.log(html.substring(rssvIdx + 2000, rssvIdx + 7000));
