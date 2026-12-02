const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const startIdx = html.indexOf('<div id="dealdeckOverviewContainer">');
const endMarker = '<div id="dealdeckSubViewContainer"';
const endIdx = html.indexOf(endMarker);

console.log('dealdeckOverviewContainer range:', startIdx, endIdx);
console.log('Total characters:', endIdx - startIdx);
