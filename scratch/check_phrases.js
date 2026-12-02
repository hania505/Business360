const fs = require('fs');
const content = fs.readFileSync('index.html', 'utf8');

const promptMatches = [
  'Human Rep',
  'Human Sales Decision',
  'Human Approval',
  'Every deal ends with',
  'strictly up to the human',
  'AI suggests reasons, but the sales rep selects',
  '(Editable)',
  'Editable)',
  '(Fully Editable)'
];

promptMatches.forEach(m => {
  const count = (content.toLowerCase().split(m.toLowerCase()).length - 1);
  console.log(m + ' count:', count);
});

// Check stepper structure
const hasAllInStepper = content.includes('All Pipeline Stages</div>');
console.log('Stepper has All card:', hasAllInStepper);

// Check filter select
const hasFilterSelect = content.includes('Filter Stage:');
console.log('Has Filter Stage select:', hasFilterSelect);

// Check layout switcher at bottom right with "Layout:"
const hasLayoutWord = content.includes('Layout:</span>');
console.log('Has Layout: label:', hasLayoutWord);
