const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

// Let's inspect all of dealdeckOverviewContainer
const startIdx = html.indexOf('id="dealdeckOverviewContainer"');
const endIdx = html.indexOf('id="wsRecordsTableCard"');
console.log('dealdeckOverviewContainer length to wsRecordsTableCard:', endIdx - startIdx);

// Let's check what comes after wsRecordsTableCard
const nextSubView = html.indexOf('id="subview-pipeline"');
console.log('wsRecordsTableCard to subview-pipeline length:', nextSubView - endIdx);

// Let's print the structure of dealdeckOverviewContainer
console.log('\n--- dealdeckOverviewContainer full contents: ---');
console.log(html.substring(startIdx, Math.min(startIdx + 4000, nextSubView)));

// Let's inspect pageExecutive structure
const execIdx = html.indexOf('id="pageExecutive"');
const execEnd = html.indexOf('id="pageLivingHome"'); // or whatever page follows
console.log('\n--- pageExecutive length: ---', execIdx, execEnd);
