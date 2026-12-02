const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

// Find box-shadow with color-mix or rgba or glow
const glowMatches = html.match(/[^\n;{}]*box-shadow:[^\n;}]*(?:rgba|color-mix|#)[^\n;}]*/g);
console.log('Glow shadows found:');
if (glowMatches) {
  glowMatches.forEach(m => {
    if (m.includes('0 0 ') || m.includes('color-mix') || m.includes('glow')) {
      console.log('  ', m.trim());
    }
  });
}

// Find pulse or dot classes
const pulseMatches = html.match(/\.pulse[^\n{]*\{[\s\S]*?\}/g);
console.log('Pulse matches:', pulseMatches);
