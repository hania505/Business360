const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const modStart = html.indexOf('const MODULES = {');
const modEnd = html.indexOf('let activeModuleKey =');
console.log(html.substring(modStart, modEnd));
