const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// 1. Remove the "All Deals" square card from the stepper so exactly 5 stages appear side-by-side
const oldStepperContent = `          <!-- Squared Stage Navigation Options (Click to Filter Stage) -->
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

const newStepperContent = `          <!-- 5 Pipeline Stages (Click any stage to filter) -->
          <div class="pipeline-stage-stepper" style="margin-top: 14px; margin-bottom: 0;">
            <div class="stage-step-card \${filterStage === 'qualification' ? 'active' : ''}" onclick="filterPipelineStage('qualification')">`;

html = html.replace(oldStepperContent, newStepperContent);

// 2. In the 5 stages box, place the stage filter select on the bottom left, and the Layout switcher on the bottom right with "Layout:"
const oldCloseStepperAndToolbar = `          </div>
        </div>

        <!-- Render Content by Active View Mode -->`;

const newCloseStepperAndToolbar = `          </div>

          <!-- Bottom Bar of 5 Stages Box: Filter Select (Left) + Layout Options (Right) -->
          <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; margin-top: 14px; padding-top: 12px; border-top: 1px solid var(--border);">
            <!-- Stage Filter Select Dropdown -->
            <div style="display: flex; align-items: center; gap: 8px;">
              <span style="font-size: 11px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.04em;">Filter Stage:</span>
              <select class="filter-select-pill" onchange="filterPipelineStage(this.value)" style="font-size: 12.5px; padding: 6px 12px; border-radius: 8px; border: 1px solid var(--border); background: var(--surface); color: var(--text-main); font-weight: 600; cursor: pointer;">
                <option value="all" \${filterStage === 'all' ? 'selected' : ''}>All Pipeline Stages (\${counts.total})</option>
                <option value="qualification" \${filterStage === 'qualification' ? 'selected' : ''}>1. Lead Qualification (\${counts.qualification})</option>
                <option value="discovery" \${filterStage === 'discovery' ? 'selected' : ''}>2. Discovery (\${counts.discovery})</option>
                <option value="proposal" \${filterStage === 'proposal' ? 'selected' : ''}>3. Proposal (\${counts.proposal})</option>
                <option value="negotiation" \${filterStage === 'negotiation' ? 'selected' : ''}>4. Negotiation (\${counts.negotiation})</option>
                <option value="closure" \${filterStage === 'closure' ? 'selected' : ''}>5. Closed Deals (\${counts.closure})</option>
              </select>
            </div>

            <!-- Layout Options at Bottom Right with "Layout:" -->
            <div style="display: flex; align-items: center; gap: 8px;">
              <span style="font-size: 11px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.04em;">Layout:</span>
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
            </div>
          </div>
        </div>

        <!-- Render Content by Active View Mode -->`;

html = html.replace(oldCloseStepperAndToolbar, newCloseStepperAndToolbar);

// Remove the layout toggle group from the top toolbar row so it is only at the bottom right of the 5 stages box
const oldTopToolbarRight = `            <div style="display: flex; gap: 10px; align-items: center; flex-wrap: wrap;">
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

const newTopToolbarRight = `            <div style="display: flex; gap: 10px; align-items: center; flex-wrap: wrap;">
              <button class="btn-action-primary" onclick="openCreateLeadModal()">
                &plus; New Opportunity
              </button>
              <button class="btn-back" onclick="selectSidebarItem(document.querySelector('#sidebarNavMenu [data-item-id=dashboard]'), 'dashboard')">
                &larr; Back to Dashboard
              </button>
            </div>`;

html = html.replace(oldTopToolbarRight, newTopToolbarRight);

// 3. Update helper functions to support editing any BANT pillar or recommendation
const updatedDynamicHandlers = `
    function updateStageAiRec(dealId, stageKey, val) {
      const deal = SALES_DEALS.find(d => d.id === dealId);
      if (!deal) return;
      if (stageKey === 'qualification' && deal.qualification && deal.qualification.aiReport) {
        deal.qualification.aiReport.recommendation = val.trim();
      }
    }

    function updateBantPillarDetail(dealId, pillarKey, val) {
      const deal = SALES_DEALS.find(d => d.id === dealId);
      if (!deal || !deal.qualification || !deal.qualification.aiReport) return;
      if (!deal.qualification.aiReport.bantBreakdown) {
        deal.qualification.aiReport.bantBreakdown = {
          budget: { score: 25, detail: '' },
          authority: { score: 25, detail: '' },
          need: { score: 25, detail: '' },
          timeline: { score: 25, detail: '' }
        };
      }
      if (deal.qualification.aiReport.bantBreakdown[pillarKey]) {
        deal.qualification.aiReport.bantBreakdown[pillarKey].detail = val.trim();
      }
    }

    function updateBantPillarScore(dealId, pillarKey, val) {
      const deal = SALES_DEALS.find(d => d.id === dealId);
      if (!deal || !deal.qualification || !deal.qualification.aiReport) return;
      const num = parseInt(val, 10);
      if (isNaN(num)) return;
      if (deal.qualification.aiReport.bantBreakdown && deal.qualification.aiReport.bantBreakdown[pillarKey]) {
        deal.qualification.aiReport.bantBreakdown[pillarKey].score = Math.min(25, Math.max(0, num));
        const bb = deal.qualification.aiReport.bantBreakdown;
        deal.qualification.aiReport.fitScore = (bb.budget.score || 0) + (bb.authority.score || 0) + (bb.need.score || 0) + (bb.timeline.score || 0);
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

html = html.replace(/function updateStageAiRec[\s\S]*?function openStageConsole\(dealId\) \{/, updatedDynamicHandlers + '\n    function openStageConsole(dealId) {');

// 4. Clean up prompt-like text in Stage 1 & make BANT pillar details editable directly
const oldStage1Pillars = `            <!-- 4 Pillars Grid -->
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

            <!-- Recommendation (Fully Editable by User) -->
            <div style="background: rgba(37,99,235,0.06); border-left: 3px solid #2563eb; padding: 12px 14px; border-radius: 0 8px 8px 0;">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                <b style="color: #2563eb; font-size: 12px; text-transform: uppercase;">AI Strategic Recommendation (Editable):</b>
                <span style="font-size: 11px; color: var(--text-muted); font-style: italic;">Modify guidance before approving</span>
              </div>
              <textarea class="stage-input-field" rows="2" style="width: 100%; border: 1px solid rgba(37,99,235,0.25); background: var(--surface); font-size: 12.5px; font-weight: 600; color: var(--text-main); line-height: 1.5; padding: 8px 10px; border-radius: 6px; box-sizing: border-box;" onchange="updateStageAiRec('\${deal.id}', 'qualification', this.value)">\${qr.recommendation}</textarea>
            </div>
          </div>

          <!-- Human-in-the-loop Decision -->
          <div style="background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 18px;">
            <h4 style="margin: 0 0 8px 0; font-size: 14px;">Human Sales Decision &bull; Qualify or Reject Lead</h4>
            <p style="font-size: 12px; color: var(--text-muted); margin: 0 0 14px 0;">
              AI provides recommendations, but the final decision to move from a stage to the next is always strictly up to the human sales rep.
            </p>

            <div style="display: flex; gap: 12px; flex-wrap: wrap;">
              <button class="btn-action-primary" onclick="advanceDealStage('\${deal.id}', 'discovery', 'Lead verified and approved by Sales Rep.')">
                &check; Accept Lead &amp; Advance to Discovery &rarr;
              </button>
              <button class="btn-action-danger" onclick="toggleDisqualifySection('\${deal.id}')">
                &times; Reject / Disqualify Lead
              </button>
            </div>`;

const newStage1Pillars = `            <!-- 4 Pillars Grid (Directly Modifiable by User) -->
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
                <textarea class="stage-input-field" rows="2" style="font-size: 11.5px; line-height: 1.4; resize: none; margin-top: 2px; width: 100%; box-sizing: border-box;" onchange="updateBantPillarDetail('\${deal.id}', 'budget', this.value)">\${bant.budget.detail}</textarea>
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
                <textarea class="stage-input-field" rows="2" style="font-size: 11.5px; line-height: 1.4; resize: none; margin-top: 2px; width: 100%; box-sizing: border-box;" onchange="updateBantPillarDetail('\${deal.id}', 'authority', this.value)">\${bant.authority.detail}</textarea>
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
                <textarea class="stage-input-field" rows="2" style="font-size: 11.5px; line-height: 1.4; resize: none; margin-top: 2px; width: 100%; box-sizing: border-box;" onchange="updateBantPillarDetail('\${deal.id}', 'need', this.value)">\${bant.need.detail}</textarea>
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
                <textarea class="stage-input-field" rows="2" style="font-size: 11.5px; line-height: 1.4; resize: none; margin-top: 2px; width: 100%; box-sizing: border-box;" onchange="updateBantPillarDetail('\${deal.id}', 'timeline', this.value)">\${bant.timeline.detail}</textarea>
              </div>
            </div>

            <!-- Recommendation -->
            <div style="background: rgba(37,99,235,0.06); border-left: 3px solid #2563eb; padding: 12px 14px; border-radius: 0 8px 8px 0;">
              <b style="color: #2563eb; font-size: 12px; text-transform: uppercase; display: block; margin-bottom: 6px;">AI Strategic Recommendation:</b>
              <textarea class="stage-input-field" rows="2" style="width: 100%; border: 1px solid rgba(37,99,235,0.25); background: var(--surface); font-size: 12.5px; font-weight: 600; color: var(--text-main); line-height: 1.5; padding: 8px 10px; border-radius: 6px; box-sizing: border-box;" onchange="updateStageAiRec('\${deal.id}', 'qualification', this.value)">\${qr.recommendation}</textarea>
            </div>
          </div>

          <!-- Stage Decision Action -->
          <div style="background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 18px;">
            <h4 style="margin: 0 0 6px 0; font-size: 14px;">Stage Decision</h4>
            <p style="font-size: 12px; color: var(--text-muted); margin: 0 0 14px 0;">
              Validate qualification score and proceed to technical discovery.
            </p>

            <div style="display: flex; gap: 12px; flex-wrap: wrap;">
              <button class="btn-action-primary" onclick="advanceDealStage('\${deal.id}', 'discovery', 'Approved for Discovery')">
                &check; Advance to Discovery &rarr;
              </button>
              <button class="btn-action-danger" onclick="toggleDisqualifySection('\${deal.id}')">
                &times; Disqualify Opportunity
              </button>
            </div>`;

html = html.replace(oldStage1Pillars, newStage1Pillars);

// 5. Clean up Stage 2 prompt text
html = html.replace(
  'AI generated recommended questions and preparation items. You can modify, complete, or add steps.',
  'Presales milestone checklist tailored to client operational priorities.'
);
html = html.replace('&check; Human Approval: Advance to Proposal Phase &rarr;', '&check; Advance to Proposal Phase &rarr;');

// 6. Clean up Stage 3 Proposal prompt text and "(Editable)" words
html = html.replace('AI Recommended Proposal Draft (Fully Editable)', 'AI Recommended Proposal Draft');
html = html.replace('User can modify scope, budget, timeline, and policy directly', 'Commercial scope, pricing, and execution terms generated from discovery findings.');
html = html.replace('Recommended Scope (Editable)', 'Recommended Scope');
html = html.replace('&check; Human Approval: Advance to Negotiation &rarr;', '&check; Advance to Negotiation &rarr;');

// 7. Clean up Stage 4 Negotiation prompt text and "(Editable)" words
html = html.replace(
  `            <!-- Playbook Tactical Recommendation (Editable) -->
            <div style="padding: 12px 14px; background: rgba(37,99,235,0.06); border-left: 3px solid #2563eb; border-radius: 0 8px 8px 0; font-size: 12.5px;">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                <b style="color: #2563eb; font-size: 12px; text-transform: uppercase;">AI Tactical Playbook Countermeasure (Editable):</b>
                <span style="font-size: 11px; color: var(--text-muted); font-style: italic;">Customize negotiation tactics in real time</span>
              </div>
              <textarea class="stage-input-field" rows="2" style="width: 100%; border: 1px solid rgba(37,99,235,0.25); background: var(--surface); font-size: 12.5px; font-weight: 600; color: var(--text-main); padding: 8px 10px; border-radius: 6px; box-sizing: border-box;" onchange="updateNegotiationField('\${deal.id}', 'aiRecommendation', this.value)">\${rating.aiRecommendation || pb.tradeOffStrategy || 'Hold price firm. Focus on total cost of ownership (TCO) and rapid time-to-value rather than discounting.'}</textarea>
            </div>`,
  `            <!-- Playbook Tactical Recommendation -->
            <div style="padding: 12px 14px; background: rgba(37,99,235,0.06); border-left: 3px solid #2563eb; border-radius: 0 8px 8px 0; font-size: 12.5px;">
              <b style="color: #2563eb; font-size: 12px; text-transform: uppercase; display: block; margin-bottom: 6px;">AI Tactical Playbook Countermeasure:</b>
              <textarea class="stage-input-field" rows="2" style="width: 100%; border: 1px solid rgba(37,99,235,0.25); background: var(--surface); font-size: 12.5px; font-weight: 600; color: var(--text-main); padding: 8px 10px; border-radius: 6px; box-sizing: border-box;" onchange="updateNegotiationField('\${deal.id}', 'aiRecommendation', this.value)">\${rating.aiRecommendation || pb.tradeOffStrategy || 'Hold price firm. Focus on total cost of ownership (TCO) and rapid time-to-value rather than discounting.'}</textarea>
            </div>`
);

// 8. Clean up Stage 4 Final Deal Closure prompt meta-text:
html = html.replace(
  `          <!-- Stage 4 Closure Decision -->
          <div style="background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 18px;">
            <h4 style="margin: 0 0 6px 0; font-size: 14px;">Final Deal Closure &bull; Human Rep Decision</h4>
            <p style="font-size: 12px; color: var(--text-muted); margin: 0 0 16px 0;">
              Every deal ends with either Win or Loss. AI suggests reasons, but the sales rep selects or enters the verified cause.
            </p>`,
  `          <!-- Stage 4 Closure Decision -->
          <div style="background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 18px;">
            <h4 style="margin: 0 0 6px 0; font-size: 14px;">Final Deal Closure</h4>
            <p style="font-size: 12px; color: var(--text-muted); margin: 0 0 16px 0;">
              Record verified outcome and commercial drivers to calibrate forecasting accuracy.
            </p>`
);

// 9. Clean up internal status strings in deal data:
html = html.replace(/'Accepted by Human Rep'/g, "'Approved'");
html = html.replace(/Lead verified and approved by Sales Rep\./g, 'Approved for Discovery');
html = html.replace(/Explainable win\/loss factors decided by sales reps to train presales accuracy/g, 'Structured win/loss analytics to drive continuous win rate optimization');

// 10. Write changes to index.html and sync to Business360_Six_Sections_Mockup.html
fs.writeFileSync('index.html', html, 'utf8');
fs.writeFileSync('Business360_Six_Sections_Mockup.html', html, 'utf8');

console.log('Enterprise cleanup completed successfully!');
