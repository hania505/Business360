const fs = require('fs');
const scope = fs.readFileSync('GrowthOS_Initial_Scope.html', 'utf8');

function extractSection(title, maxLen = 1500) {
  const idx = scope.indexOf(title);
  if (idx !== -1) {
    console.log(`=== ${title} ===`);
    console.log(scope.substring(idx, idx + maxLen).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' '));
  } else {
    console.log(`=== ${title} NOT FOUND ===`);
  }
}

extractSection('Sales & Opportunity Intelligence');
extractSection('Interactive AI Opportunity Assistant');
extractSection('Win / Loss Learning');
extractSection('Customer Growth Intelligence');
extractSection('Executive Control Tower');
extractSection('Investment Planning & Scenario Simulation');
