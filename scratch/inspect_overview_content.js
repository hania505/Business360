const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const startIdx = html.indexOf('<div id="dealdeckOverviewContainer">');
const endMarker = '<div id="dealdeckSubViewContainer"';
const endIdx = html.indexOf(endMarker);

console.log('Start index:', startIdx);
console.log('End index:', endIdx);

const overviewContent = html.substring(startIdx, endIdx);
console.log('Total length of overviewContent:', overviewContent.length);

// Let's search what sections exist inside overviewContent
const sections = overviewContent.match(/<section[^>]*>|<div class="[^"]*card[^"]*"|id="[^"]*"/g);
console.log('Overview content structure tags:', sections ? sections.slice(0, 30) : []);
