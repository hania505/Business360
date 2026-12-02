const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const sovIdx = html.indexOf('function showOverviewView');
console.log(html.substring(sovIdx, sovIdx + 1200));
