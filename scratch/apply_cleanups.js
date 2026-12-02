const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// 1. Remove emoji entities &#127942; and &#10060;
html = html.replace(/&#127942;\s*Mark Deal as WON &rarr;/g, 'Mark Deal as Won &rarr;');
html = html.replace(/&times;\s*Mark Deal as LOST &rarr;/g, 'Mark Deal as Lost &rarr;');
html = html.replace(
  /<div style="font-size: 28px; margin-bottom: 8px;">\$\{isWon \? '&#127942;' : '&#10060;'\}<\/div>/g,
  '<div style="margin-bottom: 12px;"><span class="${isWon ? \'badge-pill-green\' : \'badge-pill-red\'}" style="font-size: 13px; font-weight: 800; padding: 6px 16px; border-radius: 999px;">${isWon ? \'CONTRACT WON\' : \'OPPORTUNITY CLOSED (LOST)\'}</span></div>'
);

// 2. Remove long paragraphs from renderSalesPipelineView (Kanban cards)
const oldKanbanNeedBox = `                <div class="deal-need-box" style="margin-top: 12px;">
                  <div>
                    <span class="need-pill-label label-request">Customer Request:</span>
                    <p style="margin: 2px 0 0 0; color: var(--text-main);">"\${d.customerRequest}"</p>
                  </div>
                  <div style="border-top: 1px dashed var(--border); padding-top: 6px; margin-top: 4px;">
                    <span class="need-pill-label label-need">Real Customer Need:</span>
                    <p style="margin: 2px 0 0 0; font-weight: 600; color: var(--text-main);">\${d.customerNeed}</p>
                  </div>
                </div>`;

const newKanbanNeedBox = `                <div style="margin: 10px 0 6px 0; display: flex; align-items: center; justify-content: space-between; gap: 6px;">
                  <span class="badge-pill-blue" style="font-size: 10.5px; font-weight: 700; padding: 3px 8px;">Scope &amp; Objectives Defined</span>
                  <span style="font-size: 11px; color: var(--text-muted);">Click to inspect &rarr;</span>
                </div>`;

if (html.includes(oldKanbanNeedBox)) {
  html = html.replace(oldKanbanNeedBox, newKanbanNeedBox);
  console.log('Replaced kanban need box successfully.');
} else {
  console.log('Warning: oldKanbanNeedBox exact match not found, using regex...');
  html = html.replace(/<div class="deal-need-box" style="margin-top: 12px;">[\s\S]*?<\/div>\s*<\/div>/, newKanbanNeedBox);
}

// 3. Remove long paragraphs from renderWsTable
const oldWsTableSales = `            <tr onclick="openStageConsole('\${r.dealId}')" style="cursor: pointer;">
              <td><b>\${r.account}</b></td>
              <td>
                <div style="font-size: 11.5px; color: #059669; font-weight: 700;">[NEED]: \${r.customerNeed || r.title}</div>
                <div style="font-size: 11px; color: #d97706; margin-top: 2px;">[REQUEST]: "\${r.customerRequest || r.title}"</div>
              </td>`;

const newWsTableSales = `            <tr onclick="openStageConsole('\${r.dealId}')" style="cursor: pointer;">
              <td><b>\${r.account}</b></td>
              <td>
                <div style="font-weight: 600; color: var(--text-main); font-size: 13px;">\${r.title}</div>
                <div style="font-size: 11px; color: var(--text-muted); margin-top: 2px;">Click to inspect scope &amp; action plan</div>
              </td>`;

if (html.includes(oldWsTableSales)) {
  html = html.replace(oldWsTableSales, newWsTableSales);
  console.log('Replaced renderWsTable sales cells successfully.');
} else {
  console.log('Warning: oldWsTableSales exact match not found, checking regex...');
  html = html.replace(/<div style="font-size: 11\.5px; color: #059669; font-weight: 700;">\[NEED\]:[\s\S]*?<\/td>/,
    `<div style="font-weight: 600; color: var(--text-main); font-size: 13px;">\${r.title}</div>
                <div style="font-size: 11px; color: var(--text-muted); margin-top: 2px;">Click to inspect scope &amp; action plan</div>
              </td>`
  );
}

// 4. Remove long paragraphs in ai-opp-card (AI Opportunity Intelligence)
const oldAiOppCard = `                  <div style="background:var(--bg-alt); padding:8px 10px; border-radius:6px; font-size:12px; margin-bottom:10px;">
                    <b>Need:</b> \${r.customerNeed}
                  </div>
                  <p style="font-size:12.5px; color:var(--text-muted); line-height:1.5;">
                    \${r.qualification ? r.qualification.aiReport.recommendation : 'AI monitoring active.'}
                  </p>`;

const newAiOppCard = `                  <div style="margin: 6px 0 10px 0;">
                    <div style="font-weight: 600; color: var(--text-main); font-size: 13px; margin-bottom: 4px;">\${r.title}</div>
                    <div style="font-size: 11px; color: var(--text-muted);">Strategic objectives defined &bull; Click to inspect action plan</div>
                  </div>`;

if (html.includes(oldAiOppCard)) {
  html = html.replace(oldAiOppCard, newAiOppCard);
  console.log('Replaced ai-opp-card content successfully.');
}

// 5. Replace Won/Lost table header and cell (line 5622 & 5633)
html = html.replace('<th>Real Customer Need</th>', '<th>Strategic Objective</th>');
html = html.replace('<td>${d.customerNeed}</td>', '<td><b>${d.title}</b></td>');

// 6. Professional Enterprise SaaS vocabulary replacements:
// Replace 'Create Lead (by AI)' with 'Convert to Opportunity'
html = html.replace(/Create Lead \(by AI\)/g, 'Convert to Opportunity');

// Replace 'AI Detected Expansion Opportunities • Create Lead to Pipeline'
html = html.replace(
  'AI Detected Expansion Opportunities &bull; Create Lead to Pipeline',
  'AI-Detected Account Expansion &bull; Convert to Opportunities'
);

// Replace subtitle description
html = html.replace(
  'Click "Create Lead (by AI)" to automatically convert growth signals into active leads in Stage 1.',
  'Click "Convert to Opportunity" to transition high-confidence expansion signals into active pipeline opportunities.'
);

// Replace Reactivation table header
html = html.replace(
  '<th>Reactivate &bull; Create Lead</th>',
  '<th>Reactivation Action</th>'
);

// Header "+ Create New Lead" button
html = html.replace('&plus; Create New Lead', '&plus; New Opportunity');

// Modal label replacements
html = html.replace(
  'Customer Explicit Request (What they asked for)',
  'Client Stated Scope'
);

html = html.replace(
  'Real Customer Need (Underlying Business Problem)',
  'Strategic Business Objective'
);

html = html.replace(
  '<span style="color:#d97706; font-size:10px; font-weight:800;">[WHAT THEY ASKED FOR]</span>',
  '<span style="color:#d97706; font-size:10px; font-weight:800;">[STATED SCOPE]</span>'
);

html = html.replace(
  '<span style="color:#059669; font-size:10px; font-weight:800;">[REAL BUSINESS PROBLEM]</span>',
  '<span style="color:#059669; font-size:10px; font-weight:800;">[STRATEGIC OBJECTIVE]</span>'
);

html = html.replace(
  'placeholder="Literal request (e.g. \'Build an AI chatbot that connects to all databases in 10 days\')"',
  'placeholder="Client stated requirements or deliverables as originally requested..."'
);

html = html.replace(
  'placeholder="Underlying pain point (e.g. \'Reduce tier-1 support response times and call center operating costs by 40%\')"',
  'placeholder="Core business problem, operational pain point, or strategic business objective..."'
);

html = html.replace(
  'Run AI Qualification &amp; Create Lead &rarr;',
  'Run Qualification Assessment &rarr;'
);

// Write updated index.html and sync copy
fs.writeFileSync('index.html', html, 'utf8');
fs.writeFileSync('Business360_Six_Sections_Mockup.html', html, 'utf8');

console.log('All replacements completed successfully and synced!');
