const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const execIdx = html.indexOf('id="pageExecutive"');
const execEnd = html.indexOf('id="pageWorkspace"');
const execContent = html.substring(execIdx, execEnd);

const secMatches = [...execContent.matchAll(/<section class="exec-module-section"[^>]*id="([^"]+)"[\s\S]*?(?=<section|<\/div>\s*<\/div>\s*<!-- -)/g)];
secMatches.forEach(m => {
  console.log('Found section:', m[1], 'Length:', m[0].length);
  // print first 500 chars of each section
  console.log(m[0].substring(0, 400).replace(/\s+/g, ' '));
  console.log('---');
});
