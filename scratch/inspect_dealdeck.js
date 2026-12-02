const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const startTag = '<div id="dealdeckOverviewContainer">';
const startIdx = html.indexOf(startTag);
console.log('dealdeckOverviewContainer index:', startIdx);

// Let's find subviews inside pageWorkspace
const subviews = [...html.matchAll(/id="(subview-[^"]+)"/g)].map(m => m[1]);
console.log('Subviews found in html:', subviews);

// Find where dealdeckOverviewContainer ends
const nextMarker = html.indexOf('<div class="ws-subview" id="subview-pipeline"');
console.log('subview-pipeline index:', nextMarker);

console.log('dealdeckOverviewContainer length:', nextMarker - startIdx);
console.log('dealdeckOverviewContainer code snippet:');
console.log(html.substring(startIdx, startIdx + 1500));
console.log('... MIDDLE ...');
console.log(html.substring(nextMarker - 1000, nextMarker));
