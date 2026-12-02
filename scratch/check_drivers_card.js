const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const startIdx = html.indexOf('AI Win / Loss &amp; Qualification Drivers');
console.log('Snippet around AI Win / Loss & Qualification Drivers:');
console.log(html.substring(startIdx - 100, startIdx + 2000));
