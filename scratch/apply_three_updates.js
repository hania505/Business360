const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// 1. Update AI Win / Loss & Qualification Drivers card with red and green backgrounds
const oldDriversSection = `                    <!-- Win Drivers -->
                    <div style="margin-bottom: 14px;">
                      <div style="font-size: 11px; font-weight: 800; text-transform: uppercase; color: #15803d; letter-spacing: 0.06em; margin-bottom: 6px;">
                        Top Win Drivers (High Positive Correlation)
                      </div>
                      <div style="font-size: 12px; color: var(--text-main); display: flex; flex-direction: column; gap: 5px;">
                        <div style="display: flex; justify-content: space-between; background: var(--bg-alt); padding: 6px 10px; border-radius: 6px;">
                          <span>C-Suite Sponsor Direct Alignment</span>
                          <b style="color: #15803d;">+38% Win Likelihood</b>
                        </div>
                        <div style="display: flex; justify-content: space-between; background: var(--bg-alt); padding: 6px 10px; border-radius: 6px;">
                          <span>Presales Technical POC &lt; 48h Turnaround</span>
                          <b style="color: #15803d;">+29% Win Likelihood</b>
                        </div>
                        <div style="display: flex; justify-content: space-between; background: var(--bg-alt); padding: 6px 10px; border-radius: 6px;">
                          <span>Local Sovereign 24/7 Redundancy SLA</span>
                          <b style="color: #15803d;">+24% Win Likelihood</b>
                        </div>
                      </div>
                    </div>

                    <!-- Primary Loss Causes -->
                    <div>
                      <div style="font-size: 11px; font-weight: 800; text-transform: uppercase; color: #b91c1c; letter-spacing: 0.06em; margin-bottom: 6px;">
                        Primary Loss &amp; Friction Causes
                      </div>
                      <div style="font-size: 12px; color: var(--text-main); display: flex; flex-direction: column; gap: 5px;">
                        <div style="display: flex; justify-content: space-between; background: var(--bg-alt); padding: 6px 10px; border-radius: 6px;">
                          <span>CapEx Budget Freeze / Hurdle Rate</span>
                          <b style="color: #b91c1c;">42% of Lost Deals</b>
                        </div>
                        <div style="display: flex; justify-content: space-between; background: var(--bg-alt); padding: 6px 10px; border-radius: 6px;">
                          <span>Stated Request vs Real Need Gap</span>
                          <b style="color: #b91c1c;">26% of Lost Deals</b>
                        </div>
                        <div style="display: flex; justify-content: space-between; background: var(--bg-alt); padding: 6px 10px; border-radius: 6px;">
                          <span>Competitor Deep Discount Pressure (&gt;12%)</span>
                          <b style="color: #b91c1c;">18% of Lost Deals</b>
                        </div>
                      </div>
                    </div>`;

const newDriversSection = `                    <!-- Win Drivers -->
                    <div style="margin-bottom: 14px;">
                      <div style="font-size: 11px; font-weight: 800; text-transform: uppercase; color: #15803d; letter-spacing: 0.06em; margin-bottom: 8px;">
                        Top Win Drivers (High Positive Correlation)
                      </div>
                      <div style="font-size: 12.5px; display: flex; flex-direction: column; gap: 7px;">
                        <div style="display: flex; justify-content: space-between; align-items: center; background: rgba(34, 197, 94, 0.1); border: 1px solid rgba(34, 197, 94, 0.25); padding: 8px 12px; border-radius: 8px;">
                          <span style="font-weight: 600; color: var(--text-main);">C-Suite Sponsor Direct Alignment</span>
                          <b style="color: #15803d; font-weight: 800; white-space: nowrap;">+38% Win Likelihood</b>
                        </div>
                        <div style="display: flex; justify-content: space-between; align-items: center; background: rgba(34, 197, 94, 0.1); border: 1px solid rgba(34, 197, 94, 0.25); padding: 8px 12px; border-radius: 8px;">
                          <span style="font-weight: 600; color: var(--text-main);">Presales Technical POC &lt; 48h Turnaround</span>
                          <b style="color: #15803d; font-weight: 800; white-space: nowrap;">+29% Win Likelihood</b>
                        </div>
                        <div style="display: flex; justify-content: space-between; align-items: center; background: rgba(34, 197, 94, 0.1); border: 1px solid rgba(34, 197, 94, 0.25); padding: 8px 12px; border-radius: 8px;">
                          <span style="font-weight: 600; color: var(--text-main);">Local Sovereign 24/7 Redundancy SLA</span>
                          <b style="color: #15803d; font-weight: 800; white-space: nowrap;">+24% Win Likelihood</b>
                        </div>
                      </div>
                    </div>

                    <!-- Primary Loss Causes -->
                    <div>
                      <div style="font-size: 11px; font-weight: 800; text-transform: uppercase; color: #b91c1c; letter-spacing: 0.06em; margin-bottom: 8px;">
                        Primary Loss &amp; Friction Causes
                      </div>
                      <div style="font-size: 12.5px; display: flex; flex-direction: column; gap: 7px;">
                        <div style="display: flex; justify-content: space-between; align-items: center; background: rgba(239, 68, 68, 0.1); border: 1px solid rgba(239, 68, 68, 0.25); padding: 8px 12px; border-radius: 8px;">
                          <span style="font-weight: 600; color: var(--text-main);">CapEx Budget Freeze / Hurdle Rate</span>
                          <b style="color: #b91c1c; font-weight: 800; white-space: nowrap;">42% of Lost Deals</b>
                        </div>
                        <div style="display: flex; justify-content: space-between; align-items: center; background: rgba(239, 68, 68, 0.1); border: 1px solid rgba(239, 68, 68, 0.25); padding: 8px 12px; border-radius: 8px;">
                          <span style="font-weight: 600; color: var(--text-main);">Stated Request vs Real Need Gap</span>
                          <b style="color: #b91c1c; font-weight: 800; white-space: nowrap;">26% of Lost Deals</b>
                        </div>
                        <div style="display: flex; justify-content: space-between; align-items: center; background: rgba(239, 68, 68, 0.1); border: 1px solid rgba(239, 68, 68, 0.25); padding: 8px 12px; border-radius: 8px;">
                          <span style="font-weight: 600; color: var(--text-main);">Competitor Deep Discount Pressure (&gt;12%)</span>
                          <b style="color: #b91c1c; font-weight: 800; white-space: nowrap;">18% of Lost Deals</b>
                        </div>
                      </div>
                    </div>`;

if (html.includes(oldDriversSection)) {
  html = html.replace(oldDriversSection, newDriversSection);
  console.log('[1/3] Successfully updated AI Win / Loss & Qualification Drivers backgrounds.');
} else {
  console.error('[FAIL] oldDriversSection not matched directly!');
  process.exit(1);
}

// 2. Add AI icon before AI Opportunity Assistant in MODULES.sales.navMenu
const oldAssistantMenu = "{ id: 'assistant', label: 'AI Opportunity Assistant', icon: '' }";
const newAssistantMenu = "{ id: 'assistant', label: 'AI Opportunity Assistant', icon: '<svg width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"currentColor\" style=\"display:inline-block; vertical-align:middle;\"><path d=\"M12 2l2.4 7.2 7.2 2.4-7.2 2.4L12 21l-2.4-7.2L2.4 11.6l7.2-2.4L12 2z\"/></svg>' }";

if (html.includes(oldAssistantMenu)) {
  html = html.replace(oldAssistantMenu, newAssistantMenu);
  console.log('[2/3] Successfully added AI icon to AI Opportunity Assistant menu item.');
} else {
  console.error('[FAIL] oldAssistantMenu not matched directly!');
  process.exit(1);
}

// 3. Add getFormattedRealDate() and replace Friday, December 15th 2026 with real date
const oldHtmlDate = '<p id="modReportDate">Friday, December 15th 2026</p>';
const newHtmlDate = '<p id="modReportDate">Sunday, November 29th 2026</p>';

if (html.includes(oldHtmlDate)) {
  html = html.replace(oldHtmlDate, newHtmlDate);
  console.log('[3/3a] Successfully updated static modReportDate HTML.');
} else {
  console.error('[FAIL] oldHtmlDate not matched directly!');
  process.exit(1);
}

// In openModule, replace:
// document.getElementById('modReportDate').textContent = `Friday, December 15th 2026`;
// with dynamic call:
// document.getElementById('modReportDate').textContent = getFormattedRealDate();
const oldJsDate = "document.getElementById('modReportDate').textContent = `Friday, December 15th 2026`;";
const newJsDate = "document.getElementById('modReportDate').textContent = getFormattedRealDate();";

if (html.includes(oldJsDate)) {
  html = html.replace(oldJsDate, newJsDate);
  console.log('[3/3b] Successfully updated openModule modReportDate JS assignment.');
} else {
  console.error('[FAIL] oldJsDate not matched directly!');
  process.exit(1);
}

// Also add getFormattedRealDate function definition
const helperFunction = `
    function getFormattedRealDate() {
      const d = new Date();
      const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
      const dayName = days[d.getDay()];
      const monthName = months[d.getMonth()];
      const dateNum = d.getDate();
      const year = d.getFullYear();
      const suffix = (dateNum === 1 || dateNum === 21 || dateNum === 31) ? 'st' :
                     (dateNum === 2 || dateNum === 22) ? 'nd' :
                     (dateNum === 3 || dateNum === 23) ? 'rd' : 'th';
      return \`\${dayName}, \${monthName} \${dateNum}\${suffix} \${year}\`;
    }
`;

// Insert helperFunction before openModule
const openModPos = html.indexOf('function openModule(');
if (openModPos !== -1) {
  html = html.substring(0, openModPos) + helperFunction + '\n    ' + html.substring(openModPos);
  console.log('[3/3c] Successfully inserted getFormattedRealDate helper function.');
} else {
  console.error('[FAIL] openModule position not found!');
  process.exit(1);
}

fs.writeFileSync('index.html', html, 'utf8');
console.log('All 3 updates written to index.html successfully!');
