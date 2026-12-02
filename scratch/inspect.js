const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

console.log('--- CSS Search ---');
const execModuleSection = html.match(/\.exec-module-section\s*\{[\s\S]*?\}/);
console.log('exec-module-section:', execModuleSection ? execModuleSection[0] : 'not found');

const execModuleSectionBefore = html.match(/\.exec-module-section::before\s*\{[\s\S]*?\}/);
console.log('exec-module-section::before:', execModuleSectionBefore ? execModuleSectionBefore[0] : 'not found');

const execMacroCard = html.match(/\.exec-macro-card\s*\{[\s\S]*?\}/);
console.log('exec-macro-card:', execMacroCard ? execMacroCard[0] : 'not found');

const livingModuleCard = html.match(/\.living-module-card::before\s*\{[\s\S]*?\}/);
console.log('living-module-card::before:', livingModuleCard ? livingModuleCard[0] : 'not found');

console.log('--- dealdeckOverviewContainer ---');
const dealdeckIdx = html.indexOf('id="dealdeckOverviewContainer"');
if (dealdeckIdx !== -1) {
  console.log('dealdeckOverviewContainer start:');
  console.log(html.substring(dealdeckIdx, dealdeckIdx + 1200));
}

console.log('--- pageExecutive Search ---');
const execPageIdx = html.indexOf('id="pageExecutive"');
if (execPageIdx !== -1) {
  console.log('pageExecutive start:');
  console.log(html.substring(execPageIdx, execPageIdx + 1000));
}
