const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const startIdx = html.indexOf('<div id="dealdeckOverviewContainer">');
const endMarker = '<div id="dealdeckSubViewContainer"';
const endIdx = html.indexOf(endMarker);
const content = html.substring(startIdx, endIdx);

// Look for comments or major div containers
const lines = content.split('\n');
lines.forEach((line, i) => {
  if (line.includes('<!--') || line.includes('class="card') || line.includes('class="dealdeck-') || line.includes('<section')) {
    console.log(`Line ${i}: ${line.trim()}`);
  }
});
