const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const ssiIdx = html.indexOf('function selectSidebarItem');
if (ssiIdx !== -1) {
  console.log('selectSidebarItem:');
  console.log(html.substring(ssiIdx, ssiIdx + 2500));
}

// Also let's check MODULES object definition
const modIdx = html.indexOf('const MODULES =');
if (modIdx !== -1) {
  console.log('MODULES definition:');
  console.log(html.substring(modIdx, modIdx + 1500));
}
