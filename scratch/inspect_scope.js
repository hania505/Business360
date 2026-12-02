const fs = require('fs');
const scope = fs.readFileSync('GrowthOS_Initial_Scope.html', 'utf8');

// Find sections in GrowthOS_Initial_Scope.html
const titles = [...scope.matchAll(/<h[1-4][^>]*>([\s\S]*?)<\/h[1-4]>/g)].map(m => m[1].replace(/<[^>]+>/g, '').trim());
console.log('Headings in GrowthOS_Initial_Scope.html:');
console.log(titles.slice(0, 35));

// Check Section 03/04 (Sales) and Section 13 (Executive Control Tower)
const salesSecIdx = scope.indexOf('03');
const execSecIdx = scope.indexOf('13');
console.log('Section indexes:', salesSecIdx, execSecIdx);
