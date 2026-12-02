const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const rssvIdx = html.indexOf('viewId === \'reactivation\'');
console.log(html.substring(rssvIdx, rssvIdx + 3000));
