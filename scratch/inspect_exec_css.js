const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

// Find all CSS rules for exec-
const execCss = html.match(/\.exec-[^{]*\{[\s\S]*?\}/g);
console.log('Exec CSS rules count:', execCss ? execCss.length : 0);
if (execCss) {
  execCss.forEach(rule => console.log(rule));
}
