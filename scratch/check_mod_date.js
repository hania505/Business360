const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const regex = /modReportDate/g;
let m;
while ((m = regex.exec(html)) !== null) {
  console.log(html.substring(m.index - 50, m.index + 120));
}
