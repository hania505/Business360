const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const ropsIdx = html.indexOf('function renderOverviewPipelineStepper');
console.log(html.substring(ropsIdx, ropsIdx + 2000));
