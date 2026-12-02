const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// 1. Update .exec-module-section and remove .exec-module-section::before
// Find .exec-module-section CSS
const oldExecSecCss = `.exec-module-section {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      padding: 28px 32px;
      margin-bottom: 2.2rem;
      box-shadow: var(--shadow-sm);
      position: relative;
    }
    .exec-module-section::before {
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0; height: 3px;
      background: var(--sec-color);
    }`;

const newExecSecCss = `.exec-module-section {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 18px;
      padding: 26px 30px;
      margin-bottom: 2rem;
      box-shadow: 0 1px 3px rgba(15, 23, 42, 0.04);
      position: relative;
      transition: all 0.25s ease;
    }
    .exec-module-section:hover {
      border-color: color-mix(in srgb, var(--sec-color, var(--brand)) 35%, var(--border));
      box-shadow: 0 8px 24px -6px rgba(15, 23, 42, 0.08);
    }
    .exec-module-section::before {
      display: none;
    }`;

if (html.includes(oldExecSecCss)) {
  html = html.replace(oldExecSecCss, newExecSecCss);
  console.log('Replaced .exec-module-section CSS successfully.');
} else {
  console.log('oldExecSecCss not matched directly, trying regex...');
  html = html.replace(/\.exec-module-section\s*\{[\s\S]*?\}\s*\.exec-module-section::before\s*\{[\s\S]*?\}/, newExecSecCss);
  console.log('Regex replace executed for .exec-module-section.');
}

// 2. Update .exec-macro-card (remove border-left: 4px solid var(--macro-color))
const oldMacroCss = `.exec-macro-card {
      background: var(--bg-alt);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 16px 18px;
      border-left: 4px solid var(--macro-color);
      cursor: pointer;
      transition: all 0.25s ease;
    }
    .exec-macro-card:hover {
      background: var(--surface);
      transform: translateY(-3px);
      box-shadow: var(--shadow-sm);
    }`;

const newMacroCss = `.exec-macro-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 16px 18px;
      cursor: pointer;
      transition: all 0.25s ease;
      box-shadow: 0 1px 3px rgba(15, 23, 42, 0.03);
    }
    .exec-macro-card:hover {
      border-color: color-mix(in srgb, var(--macro-color, var(--brand)) 40%, var(--border));
      transform: translateY(-2px);
      box-shadow: 0 6px 18px -4px rgba(15, 23, 42, 0.08);
    }`;

if (html.includes(oldMacroCss)) {
  html = html.replace(oldMacroCss, newMacroCss);
  console.log('Replaced .exec-macro-card CSS successfully.');
} else {
  console.log('oldMacroCss not matched directly, trying regex...');
  html = html.replace(/\.exec-macro-card\s*\{[\s\S]*?\}\s*\.exec-macro-card:hover\s*\{[\s\S]*?\}/, newMacroCss);
  console.log('Regex replace executed for .exec-macro-card.');
}

// 3. Update .living-module-card to remove neon glows and harsh backgrounds
const oldLivingCssMatch = html.match(/\.living-module-card\s*\{[\s\S]*?\}\s*\.living-module-card:hover\s*\{[\s\S]*?\}\s*\.living-module-card::before\s*\{[\s\S]*?\}/);
if (oldLivingCssMatch) {
  const newLivingCss = `.living-module-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 18px;
      padding: 24px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      box-shadow: 0 1px 3px rgba(15, 23, 42, 0.04);
      transition: all 0.25s ease;
      cursor: pointer;
      position: relative;
      overflow: hidden;
    }

    .living-module-card:hover {
      transform: translateY(-3px);
      box-shadow: 0 10px 24px -4px rgba(15, 23, 42, 0.08);
      border-color: color-mix(in srgb, var(--mod-accent) 40%, var(--border));
    }

    .living-module-card::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 3px;
      background: color-mix(in srgb, var(--mod-accent) 45%, var(--border));
      opacity: 0.85;
    }`;
  html = html.replace(oldLivingCssMatch[0], newLivingCss);
  console.log('Replaced .living-module-card CSS successfully.');
}

// 4. Update pulseDot animation to be subtle (no neon glow)
html = html.replace(
  /@keyframes pulseDot\s*\{[\s\S]*?\}/,
  `@keyframes pulseDot {
      0% { opacity: 0.9; }
      50% { opacity: 0.4; }
      100% { opacity: 0.9; }
    }`
);

fs.writeFileSync('index.html', html, 'utf8');
console.log('Step 1 CSS updates written to index.html.');
