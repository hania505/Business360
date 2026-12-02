const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const rssvIdx = html.indexOf('function renderSalesSubView');
if (rssvIdx !== -1) {
  console.log('renderSalesSubView:');
  console.log(html.substring(rssvIdx, rssvIdx + 3000));
}
