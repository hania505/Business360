const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const rspvIdx = html.indexOf('function renderSalesPipelineView');
console.log(html.substring(rspvIdx, rspvIdx + 2000));
