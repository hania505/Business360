const fs = require('fs');
const vm = require('vm');

const html = fs.readFileSync('index.html', 'utf8');

// Extract script content
const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/);
if (!scriptMatch) {
  console.error('No script found!');
  process.exit(1);
}

const jsCode = scriptMatch[1];

// Create a DOM mock
const mockElements = new Map();
function getOrCreateElem(id) {
  if (!mockElements.has(id)) {
    mockElements.set(id, {
      id,
      style: {},
      classList: {
        classes: new Set(),
        add(c) { this.classes.add(c); },
        remove(c) { this.classes.delete(c); },
        toggle(c, val) { if (val) this.classes.add(c); else this.classes.delete(c); },
        contains(c) { return this.classes.has(c); }
      },
      innerHTML: '',
      textContent: '',
      dataset: {},
      querySelectorAll: () => [],
      querySelector: () => null,
      addEventListener: () => {}
    });
  }
  return mockElements.get(id);
}

const sandbox = {
  console: { log: console.log, error: console.error, warn: console.warn },
  document: {
    getElementById: (id) => getOrCreateElem(id),
    querySelectorAll: (sel) => [],
    querySelector: (sel) => null,
    documentElement: { style: { setProperty: () => {} } },
    body: { getAttribute: () => null, setAttribute: () => {} },
    addEventListener: () => {}
  },
  window: {
    scrollTo: () => {},
    addEventListener: () => {}
  },
  setTimeout: (fn) => fn(),
  clearTimeout: () => {}
};

try {
  vm.createContext(sandbox);
  vm.runInContext(jsCode, sandbox);
  console.log('Script evaluated successfully!');

  const modules = vm.runInContext('MODULES', sandbox);
  console.log('Modules available:', Object.keys(modules));

  // Test openModule for each module
  Object.keys(modules).forEach(modKey => {
    console.log(`\nTesting openModule('${modKey}')...`);
    sandbox.openModule(modKey);
    const mod = modules[modKey];
    console.log(`  Sidebar menu items count: ${mod.navMenu.length}`);
    
    // Test each sidebar item
    mod.navMenu.forEach(item => {
      console.log(`  Testing sidebar item: ${item.id} (${item.label})`);
      const dummyBtn = { classList: { add: () => {}, remove: () => {} } };
      sandbox.selectSidebarItem(dummyBtn, item.id);
      const subContainer = sandbox.document.getElementById('dealdeckSubViewContainer');
      const overviewContainer = sandbox.document.getElementById('dealdeckOverviewContainer');
      if (item.id === 'dashboard') {
        if (overviewContainer.style.display !== 'block') {
          console.error(`    ERROR: Overview container not displayed for dashboard!`);
        } else {
          console.log(`    OK: Dashboard overview shown.`);
        }
      } else {
        if (subContainer.style.display !== 'block') {
          console.error(`    ERROR: SubContainer not displayed for ${item.id}!`);
        } else if (!subContainer.innerHTML || subContainer.innerHTML.length < 50) {
          console.error(`    ERROR: SubContainer HTML is empty or too short for ${item.id}! Length: ${subContainer.innerHTML.length}`);
        } else {
          console.log(`    OK: SubContainer populated with ${subContainer.innerHTML.length} bytes.`);
        }
      }
    });
  });

  console.log('\nAll module sidebar tests complete!');
} catch (e) {
  console.error('Error during test:', e);
}
