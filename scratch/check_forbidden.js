const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');

console.log('=== CHECKING FORBIDDEN TEXTS AND EMOJIS ===');

// 1. Emoji check
const emojiRegex = /[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/u;
const lines = html.split('\n');
let foundEmojis = 0;
lines.forEach((l, i) => {
  if (emojiRegex.test(l)) {
    console.error(`Emoji at line ${i+1}: ${l.trim()}`);
    foundEmojis++;
  }
});
console.log(`Total emojis found: ${foundEmojis}`);

// 2. Entity emojis
const e1 = (html.match(/127942/g) || []).length;
const e2 = (html.match(/10060/g) || []).length;
console.log(`Entity emojis: 127942=${e1}, 10060=${e2}`);

// 3. User prompt text / prompt meta phrases
const phrases = [
  'Every deal ends with either Win or Loss',
  'Human Rep',
  'Create Lead (by AI)',
  'WHAT THEY ASKED FOR',
  'REAL BUSINESS PROBLEM',
  'editable'
];

phrases.forEach(p => {
  const count = (html.match(new RegExp(p, 'gi')) || []).length;
  console.log(`Phrase "${p}": ${count} occurrences`);
});

// 4. Currency check - should not have $ for currencies, only EGP
const usdCurrencies = (html.match(/\$\s*\d+/g) || []).length;
console.log(`USD currency symbols found: ${usdCurrencies}`);
