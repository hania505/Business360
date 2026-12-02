const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// 1. Update .modal-overlay CSS to ensure all forms are centered and spacious
html = html.replace(
  `.modal-overlay {
      position: fixed;
      inset: 0;
      background: rgba(15, 23, 42, 0.55);
      z-index: 120;
      display: none;
      place-items: center;
      padding: 20px;
      backdrop-filter: blur(6px);
    }`,
  `.modal-overlay {
      position: fixed;
      inset: 0;
      background: rgba(15, 23, 42, 0.65);
      z-index: 9999;
      display: none;
      justify-content: center;
      align-items: center;
      padding: 24px;
      backdrop-filter: blur(8px);
    }`
);

// Update .view-toggle-btn for icon-only styling
html = html.replace(
  `    .view-toggle-btn {
      background: transparent;
      border: none;
      padding: 5px 12px;
      border-radius: 6px;
      font-size: 11.5px;
      font-weight: 700;
      color: var(--text-muted);
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      transition: all 0.15s ease;
    }`,
  `    .view-toggle-btn {
      background: transparent;
      border: none;
      width: 32px;
      height: 32px;
      padding: 0;
      border-radius: 6px;
      color: var(--text-muted);
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      transition: all 0.15s ease;
    }`
);

// 2. Update filterPipelineStage to allow toggling to 'all'
html = html.replace(
  `    function filterPipelineStage(stageKey) {
      activePipelineStageFilter = stageKey;
      const container = document.getElementById('dealdeckSubViewContainer');
      if (container) {
        renderSalesPipelineView(container, stageKey);
      }
    }`,
  `    function filterPipelineStage(stageKey) {
      if (activePipelineStageFilter === stageKey && stageKey !== 'all') {
        activePipelineStageFilter = 'all';
      } else {
        activePipelineStageFilter = stageKey;
      }
      const container = document.getElementById('dealdeckSubViewContainer');
      if (container) {
        renderSalesPipelineView(container, activePipelineStageFilter);
      }
    }`
);

// 3. Add dynamic update handlers for all AI recommendations across stages
const dynamicHandlers = `
    function updateStageAiRec(dealId, stageKey, val) {
      const deal = SALES_DEALS.find(d => d.id === dealId);
      if (!deal) return;
      if (stageKey === 'qualification' && deal.qualification && deal.qualification.aiReport) {
        deal.qualification.aiReport.recommendation = val.trim();
      }
    }

    function updateActionItemText(dealId, itemId, text) {
      const deal = SALES_DEALS.find(d => d.id === dealId);
      if (!deal || !deal.discovery || !deal.discovery.actionPlan) return;
      const item = deal.discovery.actionPlan.find(a => a.id === itemId);
      if (item) {
        item.text = text.trim();
      }
    }

    function updateProposalField(dealId, field, val) {
      const deal = SALES_DEALS.find(d => d.id === dealId);
      if (!deal) return;
      if (!deal.proposal) deal.proposal = {};
      if (!deal.proposal.aiProposal) deal.proposal.aiProposal = {};
      deal.proposal.aiProposal[field] = val.trim();
      if (field === 'recommendedBudget') {
        deal.estimatedBudget = val.trim();
        syncSalesModuleRecords();
      }
    }

    function updateNegotiationField(dealId, field, val) {
      const deal = SALES_DEALS.find(d => d.id === dealId);
      if (!deal) return;
      if (!deal.negotiation) deal.negotiation = {};
      if (!deal.negotiation.aiPlaybook) deal.negotiation.aiPlaybook = {};
      deal.negotiation.aiPlaybook[field] = val.trim();
      if (deal.negotiation.winLossRating) {
        deal.negotiation.winLossRating.aiRecommendation = val.trim();
      }
    }
`;

html = html.replace('function openStageConsole(dealId) {', dynamicHandlers + '\n    function openStageConsole(dealId) {');

// 4. Update renderSalesPipelineView:
// - Layout switcher icons placed inside top toolbar right next to "+ New Opportunity" button
// - Stepper includes "All Pipeline Deals" as first squared stage option
// - Removed the redundant duplicate filter row below the stepper
const oldToolbarHeader = `            <div style="display: flex; gap: 10px; align-items: center; flex-wrap: wrap;">
              <button class="btn-action-primary" onclick="openCreateLeadModal()">
                &plus; New Opportunity
              </button>
              <button class="btn-back" onclick="selectSidebarItem(document.querySelector('#sidebarNavMenu [data-item-id=dashboard]'), 'dashboard')">
                &larr; Back to Dashboard
              </button>
            </div>`;

const newToolbarHeader = `            <div style="display: flex; gap: 10px; align-items: center; flex-wrap: wrap;">
              <!-- Layout Options as Icons Only -->
              <div class="view-mode-toggle-group">
                <button type="button" class="view-toggle-btn \${currentPipelineViewMode === 'grid' ? 'active' : ''}" onclick="switchPipelineViewMode('grid')" title="Grid View">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>
                </button>
                <button type="button" class="view-toggle-btn \${currentPipelineViewMode === 'table' ? 'active' : ''}" onclick="switchPipelineViewMode('table')" title="Table View">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
                </button>
                <button type="button" class="view-toggle-btn \${currentPipelineViewMode === 'list' ? 'active' : ''}" onclick="switchPipelineViewMode('list')" title="List View">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>
                </button>
                <button type="button" class="view-toggle-btn \${currentPipelineViewMode === 'kanban' ? 'active' : ''}" onclick="switchPipelineViewMode('kanban')" title="Kanban Board View">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="5" height="18" rx="1"></rect><rect x="10" y="3" width="5" height="18" rx="1"></rect><rect x="17" y="3" width="5" height="18" rx="1"></rect></svg>
                </button>
              </div>

              <button class="btn-action-primary" onclick="openCreateLeadModal()">
                &plus; New Opportunity
              </button>
              <button class="btn-back" onclick="selectSidebarItem(document.querySelector('#sidebarNavMenu [data-item-id=dashboard]'), 'dashboard')">
                &larr; Back to Dashboard
              </button>
            </div>`;

html = html.replace(oldToolbarHeader, newToolbarHeader);

// In the Stepper: add the "All Deals" squared stage option at the start
const oldStepperStart = `          <!-- 5-Stage Stepper Navigation Bar -->
          <div class="pipeline-stage-stepper" style="margin-top: 14px;">
            <div class="stage-step-card \${filterStage === 'qualification' ? 'active' : ''}" onclick="filterPipelineStage('qualification')">`;

const newStepperStart = `          <!-- Squared Stage Navigation Options (Click to Filter Stage) -->
          <div class="pipeline-stage-stepper" style="margin-top: 14px;">
            <div class="stage-step-card \${filterStage === 'all' ? 'active' : ''}" onclick="filterPipelineStage('all')">
              <div class="stage-step-num">
                <span>All Deals</span>
                <span class="stage-step-count">\${counts.total}</span>
              </div>
              <div class="stage-step-name">All Pipeline Stages</div>
              <div class="stage-step-metrics">
                <span>Full Portfolio</span>
                <span>Active</span>
              </div>
            </div>

            <div class="stage-step-card \${filterStage === 'qualification' ? 'active' : ''}" onclick="filterPipelineStage('qualification')">`;

html = html.replace(oldStepperStart, newStepperStart);

// Remove the redundant filters block below the stepper:
const redundantFilterBlock = `          <!-- Controls Toolbar: Stage Filters + View Mode Switcher -->
          <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; margin-top: 14px; padding-top: 12px; border-top: 1px solid var(--border);">
            <!-- Stage Filter Chips -->
            <div style="display: flex; gap: 8px; flex-wrap: wrap; align-items: center;">
              <span style="font-size: 11px; font-weight: 700; color: var(--text-muted); text-transform: uppercase;">Stage Filter:</span>
              <button class="reason-chip \${filterStage === 'all' ? 'selected' : ''}" onclick="filterPipelineStage('all')">All Deals (\${counts.total})</button>
              <button class="reason-chip \${filterStage === 'qualification' ? 'selected' : ''}" onclick="filterPipelineStage('qualification')">1. Qualification (\${counts.qualification})</button>
              <button class="reason-chip \${filterStage === 'discovery' ? 'selected' : ''}" onclick="filterPipelineStage('discovery')">2. Discovery (\${counts.discovery})</button>
              <button class="reason-chip \${filterStage === 'proposal' ? 'selected' : ''}" onclick="filterPipelineStage('proposal')">3. Proposal (\${counts.proposal})</button>
              <button class="reason-chip \${filterStage === 'negotiation' ? 'selected' : ''}" onclick="filterPipelineStage('negotiation')">4. Negotiation (\${counts.negotiation})</button>
              <button class="reason-chip \${filterStage === 'closure' ? 'selected' : ''}" onclick="filterPipelineStage('closure')">5. Closed Deals (\${counts.closure})</button>
            </div>

            <!-- View Layout Switcher (Grid, Table, List, Kanban) -->
            <div style="display: flex; align-items: center; gap: 8px;">
              <span style="font-size: 11px; font-weight: 700; color: var(--text-muted); text-transform: uppercase;">View Layout:</span>
              <div class="view-mode-toggle-group">
                <button type="button" class="view-toggle-btn \${currentPipelineViewMode === 'grid' ? 'active' : ''}" onclick="switchPipelineViewMode('grid')" title="Grid View">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>
                  <span>Grid</span>
                </button>
                <button type="button" class="view-toggle-btn \${currentPipelineViewMode === 'table' ? 'active' : ''}" onclick="switchPipelineViewMode('table')" title="Table View">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
                  <span>Table</span>
                </button>
                <button type="button" class="view-toggle-btn \${currentPipelineViewMode === 'list' ? 'active' : ''}" onclick="switchPipelineViewMode('list')" title="List View">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>
                  <span>List</span>
                </button>
                <button type="button" class="view-toggle-btn \${currentPipelineViewMode === 'kanban' ? 'active' : ''}" onclick="switchPipelineViewMode('kanban')" title="Kanban Board View">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="5" height="18" rx="1"></rect><rect x="10" y="3" width="5" height="18" rx="1"></rect><rect x="17" y="3" width="5" height="18" rx="1"></rect></svg>
                  <span>Kanban</span>
                </button>
              </div>
            </div>
          </div>`;

html = html.replace(redundantFilterBlock, '');

// 5. Make AI recommendations dynamic and editable in all stages:
// Stage 1 Recommendation: make it an editable textarea
const oldStage1Rec = `            <!-- Recommendation -->
            <div style="background: rgba(37,99,235,0.06); border-left: 3px solid #2563eb; padding: 10px 14px; border-radius: 0 8px 8px 0; font-size: 12.5px;">
              <b style="color: #2563eb;">AI Strategic Recommendation:</b> \${qr.recommendation}
            </div>`;

const newStage1Rec = `            <!-- Recommendation (Fully Editable by User) -->
            <div style="background: rgba(37,99,235,0.06); border-left: 3px solid #2563eb; padding: 12px 14px; border-radius: 0 8px 8px 0;">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                <b style="color: #2563eb; font-size: 12px; text-transform: uppercase;">AI Strategic Recommendation (Editable):</b>
                <span style="font-size: 11px; color: var(--text-muted); font-style: italic;">Modify guidance before approving</span>
              </div>
              <textarea class="stage-input-field" rows="2" style="width: 100%; border: 1px solid rgba(37,99,235,0.25); background: var(--surface); font-size: 12.5px; font-weight: 600; color: var(--text-main); line-height: 1.5; padding: 8px 10px; border-radius: 6px; box-sizing: border-box;" onchange="updateStageAiRec('\${deal.id}', 'qualification', this.value)">\${qr.recommendation}</textarea>
            </div>`;

html = html.replace(oldStage1Rec, newStage1Rec);

// Stage 2 Action plan items: make action plan item text directly editable
html = html.replace(
  `<span class="action-item-text">\${item.text}</span>`,
  `<input type="text" class="action-item-text" value="\${item.text.replace(/"/g, '&quot;')}" onchange="updateActionItemText('\${deal.id}', '\${item.id}', this.value)" style="flex: 1; border: 1px solid transparent; background: transparent; padding: 3px 6px; border-radius: 4px; font-size: 12.5px; color: var(--text-main); font-weight: 500;" onfocus="this.style.borderColor='var(--border)'; this.style.background='var(--surface)';" onblur="this.style.borderColor='transparent'; this.style.background='transparent';" title="Click to edit step">`
);

// Stage 3 Proposal: make AI recommended proposal fields editable
const oldStage3Proposal = `          <!-- Stage 3: AI Recommended Proposal -->
          <div style="background: var(--bg-alt); border: 1px solid var(--border); border-radius: 12px; padding: 18px; margin-bottom: 18px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
              <h4 style="margin: 0; font-size: 15px;">AI Recommended Proposal Draft</h4>
              <span class="badge-pill-green">Margin: \${pr.marginEstimate || '31.5%'}</span>
            </div>

            <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 14px; margin-bottom: 14px;">
              <div style="padding: 12px; background: var(--surface); border: 1px solid var(--border); border-radius: 8px;">
                <span style="font-size: 10px; font-weight: 800; text-transform: uppercase; color: var(--brand);">Recommended Scope</span>
                <p style="margin: 4px 0 0 0; font-size: 13px; font-weight: 600; color: var(--text-main);">\${pr.recommendedScope || 'Modular Solution Scope aligned with Customer Need'}</p>
              </div>
              <div style="padding: 12px; background: var(--surface); border: 1px solid var(--border); border-radius: 8px;">
                <span style="font-size: 10px; font-weight: 800; text-transform: uppercase; color: var(--brand);">Estimated Pricing</span>
                <p style="margin: 4px 0 0 0; font-size: 15px; font-weight: 800; color: #2563eb;">\${pr.recommendedBudget || deal.estimatedBudget}</p>
              </div>
            </div>

            <div style="font-size: 12px; color: var(--text-muted); background: var(--surface); border: 1px solid var(--border); padding: 10px 12px; border-radius: 8px;">
              <b>Delivery Timeline:</b> \${pr.timeline || '16 Weeks'} &bull; <b>Policy:</b> \${pr.discountPolicy || 'Discount capped at 8%'}
            </div>
          </div>`;

const newStage3Proposal = `          <!-- Stage 3: AI Recommended Proposal (Fully Dynamic & Editable) -->
          <div style="background: var(--bg-alt); border: 1px solid var(--border); border-radius: 12px; padding: 18px; margin-bottom: 18px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
              <div>
                <h4 style="margin: 0; font-size: 15px;">AI Recommended Proposal Draft (Fully Editable)</h4>
                <span style="font-size: 11.5px; color: var(--text-muted);">User can modify scope, budget, timeline, and policy directly</span>
              </div>
              <span class="badge-pill-green">Interactive AI Proposal</span>
            </div>

            <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 14px; margin-bottom: 14px;">
              <div style="padding: 12px; background: var(--surface); border: 1px solid var(--border); border-radius: 8px;">
                <span style="font-size: 10.5px; font-weight: 800; text-transform: uppercase; color: var(--brand); display: block; margin-bottom: 4px;">Recommended Scope (Editable)</span>
                <textarea class="stage-input-field" rows="2" style="width: 100%; font-size: 13px; font-weight: 600; color: var(--text-main); box-sizing: border-box;" onchange="updateProposalField('\${deal.id}', 'recommendedScope', this.value)">\${pr.recommendedScope || 'Modular Solution Scope aligned with Customer Need'}</textarea>
              </div>
              <div style="padding: 12px; background: var(--surface); border: 1px solid var(--border); border-radius: 8px;">
                <span style="font-size: 10.5px; font-weight: 800; text-transform: uppercase; color: var(--brand); display: block; margin-bottom: 4px;">Estimated Pricing (EGP)</span>
                <input type="text" class="stage-input-field" style="font-size: 14px; font-weight: 800; color: #2563eb;" value="\${pr.recommendedBudget || deal.estimatedBudget}" onchange="updateProposalField('\${deal.id}', 'recommendedBudget', this.value)">
              </div>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 12px; font-size: 12px;">
              <div style="background: var(--surface); border: 1px solid var(--border); padding: 10px 12px; border-radius: 8px;">
                <label style="font-size: 10px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; display: block; margin-bottom: 4px;">Delivery Timeline</label>
                <input type="text" class="stage-input-field" value="\${pr.timeline || '16 Weeks'}" onchange="updateProposalField('\${deal.id}', 'timeline', this.value)">
              </div>
              <div style="background: var(--surface); border: 1px solid var(--border); padding: 10px 12px; border-radius: 8px;">
                <label style="font-size: 10px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; display: block; margin-bottom: 4px;">Gross Margin Estimate</label>
                <input type="text" class="stage-input-field" value="\${pr.marginEstimate || '31.5%'}" onchange="updateProposalField('\${deal.id}', 'marginEstimate', this.value)">
              </div>
              <div style="background: var(--surface); border: 1px solid var(--border); padding: 10px 12px; border-radius: 8px;">
                <label style="font-size: 10px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; display: block; margin-bottom: 4px;">Discount Policy</label>
                <input type="text" class="stage-input-field" value="\${pr.discountPolicy || 'Cap discount at 8.0%'}" onchange="updateProposalField('\${deal.id}', 'discountPolicy', this.value)">
              </div>
            </div>
          </div>`;

html = html.replace(oldStage3Proposal, newStage3Proposal);

// Stage 4 Negotiation: make AI recommendation and playbook countermeasure editable
const oldStage4Rec = `            <!-- Playbook Tactical Recommendation -->
            <div style="padding: 12px 14px; background: rgba(37,99,235,0.06); border-left: 3px solid #2563eb; border-radius: 0 8px 8px 0; font-size: 12.5px;">
              <b style="color: #2563eb;">AI Tactical Playbook Countermeasure:</b>
              <div style="margin-top: 4px; color: var(--text-main); line-height: 1.5;">\${rating.aiRecommendation || pb.tradeOffStrategy || 'Hold price firm. Focus on total cost of ownership (TCO) and rapid time-to-value rather than discounting.'}</div>
            </div>`;

const newStage4Rec = `            <!-- Playbook Tactical Recommendation (Editable) -->
            <div style="padding: 12px 14px; background: rgba(37,99,235,0.06); border-left: 3px solid #2563eb; border-radius: 0 8px 8px 0; font-size: 12.5px;">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                <b style="color: #2563eb; font-size: 12px; text-transform: uppercase;">AI Tactical Playbook Countermeasure (Editable):</b>
                <span style="font-size: 11px; color: var(--text-muted); font-style: italic;">Customize negotiation tactics in real time</span>
              </div>
              <textarea class="stage-input-field" rows="2" style="width: 100%; border: 1px solid rgba(37,99,235,0.25); background: var(--surface); font-size: 12.5px; font-weight: 600; color: var(--text-main); padding: 8px 10px; border-radius: 6px; box-sizing: border-box;" onchange="updateNegotiationField('\${deal.id}', 'aiRecommendation', this.value)">\${rating.aiRecommendation || pb.tradeOffStrategy || 'Hold price firm. Focus on total cost of ownership (TCO) and rapid time-to-value rather than discounting.'}</textarea>
            </div>`;

html = html.replace(oldStage4Rec, newStage4Rec);

// 6. Ensure createLeadModal and stageConsoleModal are full-screen / centered
// In createLeadModal:
html = html.replace(
  `<div style="max-width: 680px; width: 100%; background: #ffffff; border-radius: 18px; padding: 26px 30px; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25); box-sizing: border-box; max-height: 92vh; overflow-y: auto;">`,
  `<div style="width: min(96vw, 1100px); max-height: 94vh; margin: auto; background: #ffffff; border-radius: 18px; padding: 32px 38px; box-shadow: 0 25px 60px rgba(0, 0, 0, 0.3); box-sizing: border-box; overflow-y: auto;">`
);

// In stageConsoleModal:
html = html.replace(
  `<div class="modal-box" style="max-width: 820px; max-height: 90vh; overflow-y: auto;">`,
  `<div class="modal-box" style="width: min(96vw, 1200px); max-width: 1200px; height: 92vh; max-height: 92vh; margin: auto; background: var(--surface); border-radius: 18px; box-shadow: 0 25px 60px rgba(0, 0, 0, 0.3); display: flex; flex-direction: column;">`
);

// Write changes to index.html and sync copy
fs.writeFileSync('index.html', html, 'utf8');
fs.writeFileSync('Business360_Six_Sections_Mockup.html', html, 'utf8');

console.log('Applied full-screen forms, icon-only layout switcher, removed redundant filters, and made all AI recommendations editable!');
