const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const execStart = html.indexOf('<div id="pageExecutive"');
const execEnd = html.indexOf('<div id="pageWorkspace"');

console.log('pageExecutive range:', execStart, execEnd);
console.log('Current length:', execEnd - execStart);
