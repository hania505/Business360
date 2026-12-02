const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const execIdx = html.indexOf('id="pageExecutive"');
const execEnd = html.indexOf('id="pageWorkspace"');
console.log(html.substring(execIdx, execIdx + 4500));
