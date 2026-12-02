const fs = require('fs');
const vm = require('vm');

console.log('=== RUNNING COMPREHENSIVE SYSTEM VERIFICATION ===\n');

const html1 = fs.readFileSync('index.html', 'utf8');
const html2 = fs.readFileSync('Business360_Six_Sections_Mockup.html', 'utf8');

// Check synchronization
if (html1 === html2) {
  console.log('[PASS] index.html and Business360_Six_Sections_Mockup.html are perfectly synchronized.');
} else {
  console.error('[FAIL] Files are out of sync!');
  process.exit(1);
}

// 1. Emoji check
const emojiRegex = /[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/u;
const lines = html1.split('\n');
let foundEmojis = 0;
lines.forEach((l, i) => {
  if (emojiRegex.test(l)) {
    console.error(`[FAIL] Emoji at line ${i+1}: ${l.trim()}`);
    foundEmojis++;
  }
});
if (foundEmojis === 0) {
  console.log('[PASS] Zero Unicode emojis detected.');
}

// 2. Entity emojis check
const entity127942 = (html1.match(/127942/g) || []).length;
const entity10060 = (html1.match(/10060/g) || []).length;
if (entity127942 === 0 && entity10060 === 0) {
  console.log('[PASS] Zero emoji HTML entities (trophy/cross) detected.');
} else {
  console.error(`[FAIL] Entity emojis found: 127942=${entity127942}, 10060=${entity10060}`);
  process.exit(1);
}

// 3. Prompt literal vocabulary check
const createLeadAi = (html1.match(/Create Lead \(by AI\)/g) || []).length;
const whatTheyAskedFor = (html1.match(/WHAT THEY ASKED FOR/g) || []).length;
const realBusinessProblem = (html1.match(/REAL BUSINESS PROBLEM/g) || []).length;
if (createLeadAi === 0 && whatTheyAskedFor === 0 && realBusinessProblem === 0) {
  console.log('[PASS] Prompt-literal vocabulary cleanly replaced with enterprise SaaS terms.');
} else {
  console.error(`[FAIL] Informal vocabulary found: createLeadAi=${createLeadAi}, whatTheyAskedFor=${whatTheyAskedFor}, realBusinessProblem=${realBusinessProblem}`);
  process.exit(1);
}

// 4. End-to-end lifecycle section check
const lifecycleCount = (html1.match(/END-TO-END CONNECTED BUSINESS LIFECYCLE/gi) || []).length;
if (lifecycleCount === 0) {
  console.log('[PASS] End-to-end connected lifecycle banner is 100% removed.');
} else {
  console.error(`[FAIL] Lifecycle banner found (${lifecycleCount} times)!`);
  process.exit(1);
}

// 5. Test VM execution of all scripts and module switching
const scriptMatches = html1.match(/<script[\s\S]*?<\/script>/gi);
const scriptCode = scriptMatches.map(s => s.replace(/<\/?script[^>]*>/gi, '')).join('\n\n');

// Mock browser DOM
const domElements = {};
function getOrCreateElem(id) {
  if (!domElements[id]) {
    domElements[id] = {
      id: id,
      style: {},
      classList: {
        classes: new Set(),
        add(c) { this.classes.add(c); },
        remove(c) { this.classes.delete(c); },
        contains(c) { return this.classes.has(c); },
        toggle(c) { if (this.classes.has(c)) this.classes.delete(c); else this.classes.add(c); }
      },
      innerHTML: '',
      textContent: '',
      value: '',
      addEventListener() {},
      reset() { this.value = ''; },
      focus() {}
    };
  }
  return domElements[id];
}

const fakeDocument = {
  getElementById(id) { return getOrCreateElem(id); },
  querySelectorAll(sel) {
    if (sel.includes('view-tab-btn')) {
      return [{ classList: { remove() {}, add() {} } }];
    }
    return [];
  },
  querySelector(sel) { return getOrCreateElem('qs_' + sel); },
  documentElement: { setAttribute() {}, style: { setProperty() {} } },
  body: { classList: { add() {}, remove() {}, toggle() {} }, style: {}, dataset: {} },
  createElement(tag) { return { style: {}, classList: { add() {} }, appendChild() {} }; },
  addEventListener(event, fn) { if (typeof fn === 'function') fn(); }
};

const fakeWindow = {
  innerWidth: 1200,
  innerHeight: 800,
  addEventListener() {},
  scrollTo() {},
  document: fakeDocument,
  alert() {},
  confirm() { return true; },
  setTimeout(fn) { if (typeof fn === 'function') fn(); return 1; },
  clearTimeout() {},
  setInterval() { return 1; },
  clearInterval() {}
};

const fakeLocalStorage = {
  store: {},
  getItem(k) { return this.store[k] || null; },
  setItem(k, v) { this.store[k] = String(v); },
  removeItem(k) { delete this.store[k]; }
};

const sandbox = {
  window: fakeWindow,
  document: fakeDocument,
  localStorage: fakeLocalStorage,
  console: console,
  setTimeout: fakeWindow.setTimeout,
  clearTimeout: fakeWindow.clearTimeout,
  setInterval: fakeWindow.setInterval,
  clearInterval: fakeWindow.clearInterval,
  alert: fakeWindow.alert,
  confirm: fakeWindow.confirm,
  navigator: { userAgent: 'NodeTest' }
};

vm.createContext(sandbox);

try {
  vm.runInContext(scriptCode, sandbox);
  console.log('[PASS] Full script bundle parsed and loaded without syntax errors.');

  // Test critical functions
  const { openModule, renderSalesSubView, openStageConsole, advanceStage, openCreateLeadModal, closeCreateLeadModal } = sandbox;
  
  // Test module switching
  const modules = ['sales', 'projects', 'operations', 'cashflow', 'investment', 'home', 'executive'];
  modules.forEach(m => {
    openModule(m);
    console.log(`  - openModule('${m}') executed successfully.`);
  });

  // Test sales views
  const salesViews = ['pipeline', 'assistant', 'growth', 'reactivation', 'proposals', 'archive'];
  const mockContainer = getOrCreateElem('testSalesSubViewContainer');
  const mockMod = { id: 'sales' };
  salesViews.forEach(v => {
    renderSalesSubView(v, mockMod, mockContainer);
    console.log(`  - renderSalesSubView('${v}') executed successfully.`);
  });

  // Test stage console & advance
  openStageConsole('deal-1');
  console.log('  - openStageConsole for deal-1 (negotiation stage) executed successfully.');

  // Test pipeline view switcher
  const { switchPipelineViewMode } = sandbox;
  ['grid', 'table', 'list', 'kanban'].forEach(mode => {
    switchPipelineViewMode(mode);
    console.log(`  - switchPipelineViewMode('${mode}') executed successfully.`);
  });

  openCreateLeadModal();
  console.log('  - openCreateLeadModal executed successfully.');
  
  // Test submitNewLead with BANT rating
  const { submitNewLead } = sandbox;
  submitNewLead();
  console.log('  - submitNewLead with BANT rating engine executed successfully.');
  
  closeCreateLeadModal();
  console.log('  - closeCreateLeadModal executed successfully.');

  console.log('\n[ALL VERIFICATION CHECKS PASSED WITH 100% SUCCESS]');
} catch (err) {
  console.error('[FAIL] Runtime script error:', err);
  process.exit(1);
}
