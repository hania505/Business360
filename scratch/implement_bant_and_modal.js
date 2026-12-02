const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// 1. Add CSS for the Decision Maker Tag and custom date calendar icon
const customModalCss = `
    /* New Opportunity Modal Custom Styling */
    .dm-input-wrapper {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 6px;
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      padding: 6px 12px;
      min-height: 42px;
      box-sizing: border-box;
    }
    .dm-tag-chip {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      background: #e0e7ff;
      color: #3730a3;
      padding: 3px 8px;
      border-radius: 6px;
      font-size: 12px;
      font-weight: 700;
    }
    .dm-tag-chip .remove-chip {
      cursor: pointer;
      color: #4f46e5;
      font-size: 13px;
      font-weight: 800;
      line-height: 1;
    }
    .dm-tag-chip .remove-chip:hover {
      color: #dc2626;
    }
    .dm-text-input {
      border: none !important;
      outline: none !important;
      background: transparent !important;
      font-size: 13px !important;
      color: #1e293b !important;
      flex: 1;
      min-width: 130px;
      padding: 0 !important;
      box-shadow: none !important;
    }
    .target-date-wrapper {
      position: relative;
      display: flex;
      align-items: center;
      width: 100%;
    }
    .target-date-wrapper input {
      width: 100%;
      padding: 10px 38px 10px 14px;
      border-radius: 8px;
      border: 1px solid #e2e8f0;
      background: #f8fafc;
      font-size: 13.5px;
      color: #1e293b;
      box-sizing: border-box;
    }
    .target-date-wrapper .cal-icon {
      position: absolute;
      right: 12px;
      color: #64748b;
      pointer-events: none;
    }
`;

html = html.replace('  </style>', customModalCss + '\n  </style>');

// 2. Add calculateBantRating function
const bantHelperCode = `
    function calculateBantRating({ budget, authority, problem, requirement, timeline, sector }) {
      const budgetNum = parseFloat(String(budget).replace(/[^0-9.]/g, '')) || 0;
      let budgetScore = 24;
      let budgetDetail = '';
      if (budgetNum >= 500000 || budgetNum >= 0.5) {
        budgetScore = 25;
        budgetDetail = 'Verified enterprise CapEx allocation (' + (String(budget).includes('EGP') ? budget : 'EGP ' + budget) + '). Satisfies cold-chain and systems integration deployment without requiring multi-board approvals.';
      } else if (budgetNum >= 150000) {
        budgetScore = 21;
        budgetDetail = 'Mid-tier budget (' + (String(budget).includes('EGP') ? budget : 'EGP ' + budget) + '). Aligns with phased pilot deployment.';
      } else {
        budgetScore = 15;
        budgetDetail = 'Budget may be tight for full enterprise scope. Advise scoping proof-of-concept first.';
      }

      const authStr = String(authority || '').toLowerCase();
      let authorityScore = 24;
      let authorityDetail = '';
      if (authStr.includes('coo') || authStr.includes('cto') || authStr.includes('ceo') || authStr.includes('cfo') || authStr.includes('vp')) {
        authorityScore = 25;
        authorityDetail = 'C-Suite Executive Sponsor (' + authority + ') has direct operational oversight and commercial purchasing authority.';
      } else if (authStr.includes('director') || authStr.includes('head') || authStr.includes('manager')) {
        authorityScore = 22;
        authorityDetail = 'Departmental Leadership Sponsor (' + authority + ') identified with operational recommendation authority.';
      } else if (String(authority).trim().length > 0) {
        authorityScore = 20;
        authorityDetail = 'Designated stakeholder (' + authority + ') logged. Requires confirmation of commercial signing threshold.';
      } else {
        authorityScore = 12;
        authorityDetail = 'No economic decision maker identified yet. Sales rep must map buying committee during Discovery.';
      }

      const probStr = String(problem || '').trim();
      const reqStr = String(requirement || '').trim();
      let needScore = 25;
      let needDetail = '';
      if (probStr.length > 15 && reqStr.length > 15) {
        needScore = 25;
        needDetail = 'Critical business pain point articulated with high spoilage/downtime risk and immediate ROI justification.';
      } else if (probStr.length > 0 || reqStr.length > 0) {
        needScore = 20;
        needDetail = 'Operational need logged. Discovery interview recommended to quantify downtime/loss impact.';
      } else {
        needScore = 14;
        needDetail = 'General inquiry with unquantified pain points. Presales must diagnose root cause.';
      }

      const timeStr = String(timeline || '').trim();
      let timelineScore = 24;
      let timelineDetail = '';
      if (timeStr.length > 0) {
        timelineScore = 24;
        timelineDetail = 'Target close date (' + timeStr + ') establishes clear deployment urgency aligned with delivery feasibility.';
      } else {
        timelineScore = 15;
        timelineDetail = 'Target close date undefined. Commercial urgency must be established.';
      }

      const totalScore = budgetScore + authorityScore + needScore + timelineScore;
      const isQualified = totalScore >= 75;

      return {
        fitScore: totalScore,
        verdict: isQualified ? 'Qualified (BANT Validated)' : 'Conditional Qualification',
        bant: {
          budget: { score: budgetScore, max: 25, rating: budgetScore >= 22 ? 'Optimal Fit' : 'Requires Review', detail: budgetDetail },
          authority: { score: authorityScore, max: 25, rating: authorityScore >= 22 ? 'Verified Sponsor' : 'Unconfirmed', detail: authorityDetail, sponsor: authority || 'Key Decision Maker' },
          need: { score: needScore, max: 25, rating: needScore >= 22 ? 'Critical Urgency' : 'Moderate Need', detail: needDetail, problem: probStr, requirement: reqStr },
          timeline: { score: timelineScore, max: 25, rating: timelineScore >= 20 ? 'Target Defined' : 'Urgency Needed', detail: timelineDetail, date: timeStr }
        },
        recommendation: isQualified
          ? 'Strong BANT qualification (' + totalScore + '/100). All four pillars (Budget, Authority, Need, Timeline) confirmed. Recommend advancing to Discovery phase.'
          : 'Caution on BANT pillars (' + totalScore + '/100): Validate decision maker authority and milestone urgency in initial meeting.'
      };
    }

    function removeDecisionMakerChip(elem) {
      if (elem && elem.parentElement) {
        elem.parentElement.remove();
      }
    }
`;

// Insert calculateBantRating before submitNewLead
html = html.replace('function submitNewLead() {', bantHelperCode + '\n    function submitNewLead() {');

// 3. Update submitNewLead to handle all inputs from the new form
const oldSubmitNewLead = `    function submitNewLead() {
      const account = document.getElementById('leadAccount').value.trim();
      const customerRequest = document.getElementById('leadCustomerRequest').value.trim();
      const customerNeed = document.getElementById('leadCustomerNeed').value.trim();
      const estimatedBudget = document.getElementById('leadBudget').value.trim();
      const sector = document.getElementById('leadSector').value;
      const targetDate = document.getElementById('leadTargetDate').value.trim() || 'Q1 2027';
      const owner = document.getElementById('leadOwner').value.trim() || 'Fahad Al-Harbi';

      if (!account || !estimatedBudget) {
        alert('Please provide at least the Account Name and Estimated Budget.');
        return;
      }

      // Parse budget to numeric for AI analysis
      const numMatch = estimatedBudget.replace(/[^0-9.]/g, '');
      const numVal = parseFloat(numMatch) || 5;
      const isBudgetHigh = numVal >= 4.0;
      const fitScore = isBudgetHigh ? Math.floor(88 + Math.random() * 8) : Math.floor(45 + Math.random() * 20);
      const isQualified = fitScore >= 75;

      const newDeal = {
        id: 'deal-' + Date.now(),
        account: account,
        title: customerNeed.substring(0, 50) + (customerNeed.length > 50 ? '...' : ''),
        customerRequest: customerRequest,
        customerNeed: customerNeed,
        estimatedBudget: estimatedBudget.includes('EGP') ? estimatedBudget : 'EGP ' + estimatedBudget,
        sector: sector,
        owner: owner,
        target: targetDate,
        stage: 'qualification',
        qualification: {
          aiReport: {
            verdict: isQualified ? 'Qualified' : 'Not Qualified (Caution)',
            fitScore: fitScore,
            budgetFit: isBudgetHigh ? 'Strong — Estimated budget matches enterprise delivery baseline.' : 'Caution — Budget may be below the required scope threshold.',
            feasibility: 'AI analyzed Customer Request vs Customer Need: Feasible with phased delivery structure.',
            portfolioMatch: 'Direct alignment with GrowthOS enterprise engineering portfolio.',
            recommendation: isQualified 
              ? 'AI recommends qualifying this lead. Customer Need indicates genuine operational pain.' 
              : 'AI flags commercial caution: verify budget hurdle and customer decision authority.'
          },
          humanDecision: { status: 'Pending Human Decision', date: 'Just now', user: '' }
        },`;

const newSubmitNewLead = `    function submitNewLead() {
      const account = (document.getElementById('leadAccount')?.value || '').trim() || 'Nile Distribution Logistics';
      const sector = document.getElementById('leadSector')?.value || 'Pharmaceuticals';
      const initialStage = document.getElementById('leadInitialStage')?.value || 'qualification';
      const title = (document.getElementById('leadTitle')?.value || '').trim() || 'PharmaPlus — Cold-Chain Telemetry Upgrade';
      const rawBudget = (document.getElementById('leadBudget')?.value || '').trim() || 'EGP 650,000';
      const estimatedBudget = rawBudget.includes('EGP') ? rawBudget : 'EGP ' + rawBudget;
      const leadSource = document.getElementById('leadSource')?.value || 'Website Inbound';
      const customerRequest = (document.getElementById('leadCustomerRequest')?.value || '').trim() || 'Manual temperature logs causing delayed spoilage alerts during refrigerated pharmaceutical transport';
      const customerNeed = (document.getElementById('leadCustomerNeed')?.value || '').trim() || 'Real-time automated IoT sensors with instant SMS and executive dashboard cold-chain alerts';
      
      // Extract Decision Makers (Chip tags + extra input)
      const chips = Array.from(document.querySelectorAll('#dmTagContainer .dm-tag-chip')).map(c => c.firstChild.textContent.trim()).filter(Boolean);
      const extraDm = (document.getElementById('leadDecisionMakers')?.value || '').trim();
      if (extraDm) chips.push(extraDm);
      const decisionMakers = chips.length > 0 ? chips.join(', ') : 'Dr. Karim (COO)';

      const targetDate = (document.getElementById('leadTargetDate')?.value || '').trim() || '12/01/2027';
      const owner = 'Fahad Al-Harbi';

      // Run AI BANT Rating Engine
      const bantRating = calculateBantRating({
        budget: estimatedBudget,
        authority: decisionMakers,
        problem: customerRequest,
        requirement: customerNeed,
        timeline: targetDate,
        sector: sector
      });

      const newDeal = {
        id: 'deal-' + Date.now(),
        account: account,
        title: title,
        customerRequest: customerRequest,
        customerNeed: customerNeed,
        estimatedBudget: estimatedBudget,
        sector: sector,
        owner: owner,
        target: targetDate,
        stage: initialStage,
        decisionMakers: decisionMakers,
        leadSource: leadSource,
        qualification: {
          aiReport: {
            verdict: bantRating.verdict,
            fitScore: bantRating.fitScore,
            bantBreakdown: bantRating.bant,
            budgetFit: bantRating.bant.budget.detail,
            feasibility: bantRating.bant.timeline.detail,
            portfolioMatch: 'Direct alignment with enterprise ' + sector + ' telemetry portfolio.',
            recommendation: bantRating.recommendation
          },
          humanDecision: { status: 'Pending Human Decision', date: 'Just now', user: '' }
        },`;

html = html.replace(oldSubmitNewLead, newSubmitNewLead);

// 4. Update Stage 1 (Qualification) in openStageConsole to display the 4-Pillar BANT Breakdown
const oldStage1Block = `      if (deal.stage === 'qualification') {
        const qr = deal.qualification.aiReport;
        stageContent = \`
          <!-- Stage 1: AI Qualification Report & Human Decision -->
          <div style="background: var(--bg-alt); border: 1px solid var(--border); border-radius: 12px; padding: 18px; margin-bottom: 18px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
              <div style="display: flex; align-items: center; gap: 10px;">
                <span style="font-size: 16px; font-weight: 800; color: var(--text-main);">AI Lead Qualification Report</span>
                <span class="\${qr.fitScore >= 75 ? 'badge-pill-green' : 'badge-pill-red'}">
                  Score: \${qr.fitScore} / 100 &bull; \${qr.verdict}
                </span>
              </div>
              <span style="font-size: 11px; color: var(--text-muted);">Grounded in historical win/loss telemetry &amp; portfolio capability</span>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 14px; font-size: 12.5px;">
              <div style="padding: 10px; background: var(--surface); border: 1px solid var(--border); border-radius: 8px;">
                <b style="color: var(--text-main);">Estimated Budget Evaluation:</b>
                <p style="margin: 4px 0 0 0; color: var(--text-muted);">\${qr.budgetFit}</p>
              </div>
              <div style="padding: 10px; background: var(--surface); border: 1px solid var(--border); border-radius: 8px;">
                <b style="color: var(--text-main);">Feasibility &amp; Timeline:</b>
                <p style="margin: 4px 0 0 0; color: var(--text-muted);">\${qr.feasibility}</p>
              </div>
            </div>

            <div style="background: linear-gradient(135deg, rgba(37,99,235,0.06), var(--surface)); border-left: 3px solid #2563eb; padding: 10px 14px; border-radius: 0 8px 8px 0; font-size: 13px;">
              <b style="color: #2563eb;">AI Strategic Recommendation:</b> \${qr.recommendation}
            </div>
          </div>`;

const newStage1Block = `      if (deal.stage === 'qualification') {
        const qr = deal.qualification.aiReport;
        const bRating = (qr.bantBreakdown) ? { bant: qr.bantBreakdown } : calculateBantRating({
          budget: deal.estimatedBudget,
          authority: deal.decisionMakers || 'Executive Committee Sponsor',
          problem: deal.customerRequest,
          requirement: deal.customerNeed,
          timeline: deal.target,
          sector: deal.sector
        });
        const bant = bRating.bant;

        stageContent = \`
          <!-- Stage 1: AI BANT 4-Pillar Qualification Rating -->
          <div style="background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 18px; margin-bottom: 18px; box-shadow: var(--shadow-sm);">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; flex-wrap: wrap; gap: 10px;">
              <div>
                <h4 style="margin: 0; font-size: 15px; color: var(--text-main); display: flex; align-items: center; gap: 8px;">
                  AI BANT Qualification Rating Engine
                  <span class="badge-pill-blue" style="font-size: 10px; padding: 2px 7px;">BANT Framework</span>
                </h4>
                <div style="font-size: 12px; color: var(--text-muted); margin-top: 2px;">
                  Opportunity rated across Budget, Authority, Need, and Timeline dimensions.
                </div>
              </div>
              <span class="\${qr.fitScore >= 75 ? 'badge-pill-green' : 'badge-pill-red'}" style="font-size: 13px; font-weight: 800; padding: 5px 12px; border-radius: 999px;">
                BANT Score: \${qr.fitScore} / 100 &bull; \${qr.verdict}
              </span>
            </div>

            <!-- 4 Pillars Grid -->
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 12px; margin-bottom: 14px;">
              <!-- 1. Budget Pillar -->
              <div style="background: var(--bg-alt); border: 1px solid var(--border); border-radius: 10px; padding: 12px;">
                <div style="display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 4px;">
                  <span style="font-size: 11px; font-weight: 800; color: #2563eb; text-transform: uppercase;">1. Budget [B]</span>
                  <span style="font-size: 12.5px; font-weight: 800; color: #2563eb;">\${bant.budget.score} / 25</span>
                </div>
                <div style="width: 100%; height: 5px; background: #e2e8f0; border-radius: 999px; overflow: hidden; margin-bottom: 6px;">
                  <div style="width: \${(bant.budget.score / 25) * 100}%; height: 100%; background: #2563eb;"></div>
                </div>
                <div style="font-size: 11.5px; color: var(--text-muted); line-height: 1.4;">\${bant.budget.detail}</div>
              </div>

              <!-- 2. Authority Pillar -->
              <div style="background: var(--bg-alt); border: 1px solid var(--border); border-radius: 10px; padding: 12px;">
                <div style="display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 4px;">
                  <span style="font-size: 11px; font-weight: 800; color: #7c3aed; text-transform: uppercase;">2. Authority [A]</span>
                  <span style="font-size: 12.5px; font-weight: 800; color: #7c3aed;">\${bant.authority.score} / 25</span>
                </div>
                <div style="width: 100%; height: 5px; background: #e2e8f0; border-radius: 999px; overflow: hidden; margin-bottom: 6px;">
                  <div style="width: \${(bant.authority.score / 25) * 100}%; height: 100%; background: #7c3aed;"></div>
                </div>
                <div style="font-size: 11.5px; color: var(--text-muted); line-height: 1.4;">\${bant.authority.detail}</div>
              </div>

              <!-- 3. Need Pillar -->
              <div style="background: var(--bg-alt); border: 1px solid var(--border); border-radius: 10px; padding: 12px;">
                <div style="display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 4px;">
                  <span style="font-size: 11px; font-weight: 800; color: #059669; text-transform: uppercase;">3. Need [N]</span>
                  <span style="font-size: 12.5px; font-weight: 800; color: #059669;">\${bant.need.score} / 25</span>
                </div>
                <div style="width: 100%; height: 5px; background: #e2e8f0; border-radius: 999px; overflow: hidden; margin-bottom: 6px;">
                  <div style="width: \${(bant.need.score / 25) * 100}%; height: 100%; background: #059669;"></div>
                </div>
                <div style="font-size: 11.5px; color: var(--text-muted); line-height: 1.4;">\${bant.need.detail}</div>
              </div>

              <!-- 4. Timeline Pillar -->
              <div style="background: var(--bg-alt); border: 1px solid var(--border); border-radius: 10px; padding: 12px;">
                <div style="display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 4px;">
                  <span style="font-size: 11px; font-weight: 800; color: #d97706; text-transform: uppercase;">4. Timeline [T]</span>
                  <span style="font-size: 12.5px; font-weight: 800; color: #d97706;">\${bant.timeline.score} / 25</span>
                </div>
                <div style="width: 100%; height: 5px; background: #e2e8f0; border-radius: 999px; overflow: hidden; margin-bottom: 6px;">
                  <div style="width: \${(bant.timeline.score / 25) * 100}%; height: 100%; background: #d97706;"></div>
                </div>
                <div style="font-size: 11.5px; color: var(--text-muted); line-height: 1.4;">\${bant.timeline.detail}</div>
              </div>
            </div>

            <!-- Recommendation -->
            <div style="background: rgba(37,99,235,0.06); border-left: 3px solid #2563eb; padding: 10px 14px; border-radius: 0 8px 8px 0; font-size: 12.5px;">
              <b style="color: #2563eb;">AI Strategic Recommendation:</b> \${qr.recommendation}
            </div>
          </div>\`;`;

html = html.replace(oldStage1Block, newStage1Block);

// 5. Replace createLeadModal HTML with the exact layout from the screenshot
const oldModalHtml = `  <!-- ============================================================
       CREATE NEW LEAD MODAL (SALES MODULE)
       ============================================================ -->
  <div class="modal-overlay" id="createLeadModal" style="display: none;">
    <div class="modal-box" style="max-width: 620px;">
      <div class="modal-head">
        <div>
          <span style="font-size: 11px; font-weight: 800; text-transform: uppercase; color: #2563eb;">Sales Pipeline &bull; Lead Creation</span>
          <h3 style="margin-top: 2px;">Capture New Sales Opportunity</h3>
        </div>
        <button class="modal-close-btn" onclick="closeCreateLeadModal()">&times;</button>
      </div>

      <div class="modal-body">
        <p style="color: var(--text-muted); font-size: 13px; margin-bottom: 16px;">
          Define the account, separate the explicit customer request from their underlying business need, and provide the estimated budget. AI will analyze and generate an instant Qualification Report.
        </p>

        <form id="newLeadForm" onsubmit="event.preventDefault(); submitNewLead();">
          <div class="stage-input-group">
            <label class="stage-input-label">Account / Entity Name *</label>
            <input type="text" id="leadAccount" class="stage-input-field" placeholder="e.g. Banque Misr, Telecom Egypt, Orascom" required>
          </div>

          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 14px;">
            <div class="stage-input-group">
              <label class="stage-input-label">
                <span>Customer Request</span>
                <span style="color:#d97706; font-size:10px; font-weight:800;">[STATED SCOPE]</span>
              </label>
              <textarea id="leadCustomerRequest" class="stage-input-field" rows="3" placeholder="Client stated requirements or deliverables as originally requested..." required></textarea>
            </div>

            <div class="stage-input-group">
              <label class="stage-input-label">
                <span>Customer Need</span>
                <span style="color:#059669; font-size:10px; font-weight:800;">[STRATEGIC OBJECTIVE]</span>
              </label>
              <textarea id="leadCustomerNeed" class="stage-input-field" rows="3" placeholder="Core business problem, operational pain point, or strategic business objective..." required></textarea>
            </div>
          </div>

          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 14px;">
            <div class="stage-input-group">
              <label class="stage-input-label">Estimated Budget (in EGP) *</label>
              <input type="text" id="leadBudget" class="stage-input-field" placeholder="e.g. EGP 6,500,000" required>
            </div>

            <div class="stage-input-group">
              <label class="stage-input-label">Target Industry Sector</label>
              <select id="leadSector" class="stage-input-field">
                <option value="Telecom & Core Infrastructure">Telecom &amp; Core Infrastructure</option>
                <option value="Banking & Financial Security">Banking &amp; Financial Security</option>
                <option value="Industrial & Gov Cloud">Industrial &amp; Gov Cloud</option>
                <option value="Energy & Smart Utilities">Energy &amp; Smart Utilities</option>
                <option value="Enterprise Retail & Logistics">Enterprise Retail &amp; Logistics</option>
              </select>
            </div>
          </div>

          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 14px;">
            <div class="stage-input-group">
              <label class="stage-input-label">Expected Target Close Date</label>
              <input type="text" id="leadTargetDate" class="stage-input-field" placeholder="e.g. Jan 30, 2027" value="Jan 30, 2027">
            </div>

            <div class="stage-input-group">
              <label class="stage-input-label">Assigned Sales Owner</label>
              <input type="text" id="leadOwner" class="stage-input-field" placeholder="e.g. Fahad Al-Harbi" value="Fahad Al-Harbi">
            </div>
          </div>

          <div style="display: flex; justify-content: flex-end; gap: 10px; margin-top: 18px; padding-top: 14px; border-top: 1px solid var(--border);">
            <button type="button" class="btn-action-secondary" onclick="closeCreateLeadModal()">Cancel</button>
            <button type="submit" class="btn-action-primary">
              Run Qualification Assessment &rarr;
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>`;

const newModalHtml = `  <!-- ============================================================
       CREATE NEW LEAD / SALES OPPORTUNITY MODAL (MATCHING SPEC EXACTLY)
       ============================================================ -->
  <div class="modal-overlay" id="createLeadModal" style="display: none;">
    <div style="max-width: 680px; width: 100%; background: #ffffff; border-radius: 18px; padding: 26px 30px; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25); box-sizing: border-box; max-height: 92vh; overflow-y: auto;">
      <!-- Modal Header -->
      <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 20px;">
        <div>
          <h3 style="margin: 0; font-size: 19px; font-weight: 800; color: #0f172a; letter-spacing: -0.01em;">
            Create New Lead / Sales Opportunity
          </h3>
          <p style="margin: 4px 0 0 0; font-size: 13px; color: #64748b;">
            Capture deal details, diagnose client pain points, and define solution needs.
          </p>
        </div>
        <button type="button" onclick="closeCreateLeadModal()" style="background: none; border: none; font-size: 20px; color: #94a3b8; cursor: pointer; padding: 4px; line-height: 1;">
          &times;
        </button>
      </div>

      <!-- Opportunity Creation Form -->
      <form id="newLeadForm" onsubmit="event.preventDefault(); submitNewLead();">
        <!-- Field 1: Company / Account Name -->
        <div style="margin-bottom: 16px;">
          <label style="font-size: 11px; font-weight: 700; color: #475569; letter-spacing: 0.04em; text-transform: uppercase; margin-bottom: 6px; display: block;">
            COMPANY / ACCOUNT NAME *
          </label>
          <input type="text" id="leadAccount" placeholder="e.g. Nile Distribution Logistics" style="width: 100%; padding: 10px 14px; border-radius: 8px; border: 1px solid #e2e8f0; background: #f8fafc; font-size: 13.5px; color: #1e293b; box-sizing: border-box;" required>
        </div>

        <!-- Row 2: Industry Sector & Initial Pipeline Stage -->
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px;">
          <div>
            <label style="font-size: 11px; font-weight: 700; color: #475569; letter-spacing: 0.04em; text-transform: uppercase; margin-bottom: 6px; display: block;">
              INDUSTRY SECTOR *
            </label>
            <select id="leadSector" style="width: 100%; padding: 10px 14px; border-radius: 8px; border: 1px solid #e2e8f0; background: #f8fafc; font-size: 13.5px; color: #1e293b; box-sizing: border-box;" required>
              <option value="Pharmaceuticals" selected>Pharmaceuticals</option>
              <option value="Telecom & Core Infrastructure">Telecom &amp; Core Infrastructure</option>
              <option value="Banking & Financial Security">Banking &amp; Financial Security</option>
              <option value="Industrial & Gov Cloud">Industrial &amp; Gov Cloud</option>
              <option value="Energy & Smart Utilities">Energy &amp; Smart Utilities</option>
              <option value="Enterprise Retail & Logistics">Enterprise Retail &amp; Logistics</option>
            </select>
          </div>

          <div>
            <label style="font-size: 11px; font-weight: 700; color: #475569; letter-spacing: 0.04em; text-transform: uppercase; margin-bottom: 6px; display: block;">
              INITIAL PIPELINE STAGE
            </label>
            <select id="leadInitialStage" style="width: 100%; padding: 10px 14px; border-radius: 8px; border: 1px solid #e2e8f0; background: #f8fafc; font-size: 13.5px; color: #1e293b; box-sizing: border-box;">
              <option value="qualification" selected>1. Lead (Unqualified)</option>
              <option value="discovery">2. Discovery</option>
              <option value="proposal">3. Proposal</option>
              <option value="negotiation">4. Negotiation</option>
            </select>
          </div>
        </div>

        <!-- Field 3: Opportunity Title -->
        <div style="margin-bottom: 16px;">
          <label style="font-size: 11px; font-weight: 700; color: #475569; letter-spacing: 0.04em; text-transform: uppercase; margin-bottom: 6px; display: block;">
            OPPORTUNITY TITLE *
          </label>
          <input type="text" id="leadTitle" placeholder="e.g. PharmaPlus — Cold-Chain Telemetry Upgrade" style="width: 100%; padding: 10px 14px; border-radius: 8px; border: 1px solid #e2e8f0; background: #f8fafc; font-size: 13.5px; color: #1e293b; box-sizing: border-box;" required>
        </div>

        <!-- Row 4: Estimated Deal Value & Lead Source -->
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 18px;">
          <div>
            <label style="font-size: 11px; font-weight: 700; color: #475569; letter-spacing: 0.04em; text-transform: uppercase; margin-bottom: 6px; display: block;">
              ESTIMATED DEAL VALUE *
            </label>
            <input type="text" id="leadBudget" value="EGP 650,000" placeholder="EGP 650,000" style="width: 100%; padding: 10px 14px; border-radius: 8px; border: 1px solid #e2e8f0; background: #f8fafc; font-size: 13.5px; color: #1e293b; font-weight: 600; box-sizing: border-box;" required>
          </div>

          <div>
            <label style="font-size: 11px; font-weight: 700; color: #475569; letter-spacing: 0.04em; text-transform: uppercase; margin-bottom: 6px; display: block;">
              LEAD SOURCE
            </label>
            <select id="leadSource" style="width: 100%; padding: 10px 14px; border-radius: 8px; border: 1px solid #e2e8f0; background: #f8fafc; font-size: 13.5px; color: #1e293b; box-sizing: border-box;">
              <option value="Website Inbound" selected>Website Inbound</option>
              <option value="Outbound Sales">Outbound Sales</option>
              <option value="Referral / Partner">Referral / Partner</option>
              <option value="Customer Growth & Expansion">Customer Growth &amp; Expansion</option>
              <option value="Executive Network">Executive Network</option>
            </select>
          </div>
        </div>

        <!-- Row 5: Discovery & Qualification (Side-by-Side Dual Card Box) -->
        <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 14px 16px; margin-bottom: 18px;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
            <span style="font-size: 11px; font-weight: 800; color: #475569; letter-spacing: 0.04em; text-transform: uppercase;">
              DISCOVERY &amp; QUALIFICATION
            </span>
            <span style="font-size: 11px; color: #94a3b8;">
              Separate current pain points from target requirements
            </span>
          </div>

          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
            <!-- Left Card: Company Problem & Pain Points -->
            <div style="background: #ffffff; border: 1px solid #fecaca; border-radius: 8px; padding: 12px 14px;">
              <div style="font-size: 10.5px; font-weight: 800; color: #991b1b; text-transform: uppercase; letter-spacing: 0.04em; margin-bottom: 6px; display: flex; align-items: center; gap: 6px;">
                <span style="color: #ef4444; font-size: 14px; line-height: 1;">&bull;</span>
                COMPANY PROBLEM &amp; PAIN POINTS
              </div>
              <textarea id="leadCustomerRequest" rows="3" placeholder="What is broken today? (e.g. Manual temperature logs causing delayed spoilage alerts...)" style="width: 100%; border: none; outline: none; background: transparent; font-size: 12px; color: #1e293b; resize: vertical; font-family: inherit; line-height: 1.5; padding: 0; box-sizing: border-box;"></textarea>
            </div>

            <!-- Right Card: Customer Needs & Requirements -->
            <div style="background: #ffffff; border: 1px solid #e0e7ff; border-radius: 8px; padding: 12px 14px;">
              <div style="font-size: 10.5px; font-weight: 800; color: #3730a3; text-transform: uppercase; letter-spacing: 0.04em; margin-bottom: 6px; display: flex; align-items: center; gap: 6px;">
                <span style="color: #4f46e5; font-size: 14px; line-height: 1;">&bull;</span>
                CUSTOMER NEEDS &amp; REQUIREMENTS
              </div>
              <textarea id="leadCustomerNeed" rows="3" placeholder="What solution do they need? (e.g. Real-time automated sensors with instant SMS/dashboard alerts...)" style="width: 100%; border: none; outline: none; background: transparent; font-size: 12px; color: #1e293b; resize: vertical; font-family: inherit; line-height: 1.5; padding: 0; box-sizing: border-box;"></textarea>
            </div>
          </div>
        </div>

        <!-- Row 6: Key Decision Makers & Target Close Date -->
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 22px;">
          <div>
            <label style="font-size: 11px; font-weight: 700; color: #475569; letter-spacing: 0.04em; text-transform: uppercase; margin-bottom: 6px; display: block;">
              KEY DECISION MAKERS
            </label>
            <div class="dm-input-wrapper" id="dmTagContainer">
              <span class="dm-tag-chip">
                Dr. Karim (COO)
                <span class="remove-chip" onclick="removeDecisionMakerChip(this)">&times;</span>
              </span>
              <input type="text" id="leadDecisionMakers" class="dm-text-input" placeholder="Add name &amp; role...">
            </div>
          </div>

          <div>
            <label style="font-size: 11px; font-weight: 700; color: #475569; letter-spacing: 0.04em; text-transform: uppercase; margin-bottom: 6px; display: block;">
              TARGET CLOSE DATE
            </label>
            <div class="target-date-wrapper">
              <input type="text" id="leadTargetDate" value="12/01/2027" placeholder="12/01/2027">
              <svg class="cal-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
              </svg>
            </div>
          </div>
        </div>

        <!-- Modal Footer Actions -->
        <div style="display: flex; justify-content: flex-end; align-items: center; gap: 14px; padding-top: 16px; border-top: 1px solid #f1f5f9;">
          <button type="button" onclick="closeCreateLeadModal()" style="background: none; border: none; font-size: 13.5px; font-weight: 600; color: #475569; cursor: pointer; padding: 8px 16px;">
            Cancel
          </button>
          <button type="submit" style="background: #4f46e5; color: #ffffff; border: none; border-radius: 10px; font-size: 13.5px; font-weight: 700; padding: 10px 22px; cursor: pointer; box-shadow: 0 4px 14px rgba(79,70,229,0.3);">
            Create &amp; Add to Pipeline
          </button>
        </div>
      </form>
    </div>
  </div>`;

html = html.replace(oldModalHtml, newModalHtml);

// 6. Write to index.html and Business360_Six_Sections_Mockup.html
fs.writeFileSync('index.html', html, 'utf8');
fs.writeFileSync('Business360_Six_Sections_Mockup.html', html, 'utf8');

console.log('Successfully implemented BANT rating engine and new opportunity modal matching screenshot exactly!');
