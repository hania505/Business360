const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const matches = [...html.matchAll(/salesPipelineOverviewSection|renderOverviewPipelineStepper|overviewPipelineStepper|overviewStageFilterChips/g)];
console.log('Matches found:');
matches.forEach(m => console.log(m[0]));
