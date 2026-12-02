const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

// Let's inspect MODULES.sales.navMenu and renderSalesSubView
const rssvIdx = html.indexOf('function renderSalesSubView');
console.log(html.substring(rssvIdx, rssvIdx + 3500));
