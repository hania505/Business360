const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');
const lines = html.split('\n');
console.log('Total lines:', lines.length);
for (let i = 3120; i <= 3150 && i < lines.length; i++) {
  console.log(`${i+1}: ${lines[i]}`);
}
