const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

// Find sidebar navigation
const navIdx = html.indexOf('class="dealdeck-nav"');
if (navIdx !== -1) {
  console.log('dealdeck-nav snippet:');
  console.log(html.substring(navIdx, navIdx + 1500));
}

// Find openModule full code
const omIdx = html.indexOf('function openModule(');
if (omIdx !== -1) {
  console.log('openModule snippet:');
  console.log(html.substring(omIdx, omIdx + 2000));
}

// Find dealdeckSubViewContainer
const subContainerIdx = html.indexOf('id="dealdeckSubViewContainer"');
if (subContainerIdx !== -1) {
  console.log('dealdeckSubViewContainer snippet:');
  console.log(html.substring(subContainerIdx, subContainerIdx + 1500));
}
