const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// 1. Add CSS for View Switcher and the new views (Table, List, Kanban)
const cssToInsert = `
    /* Pipeline View Switcher & Multiple Layouts */
    .view-mode-toggle-group {
      display: inline-flex;
      background: var(--bg-alt);
      padding: 3px;
      border-radius: 8px;
      border: 1px solid var(--border);
      gap: 2px;
    }
    .view-toggle-btn {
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
    }
    .view-toggle-btn:hover {
      color: var(--text-main);
      background: rgba(0, 0, 0, 0.04);
    }
    .view-toggle-btn.active {
      background: var(--surface);
      color: #2563eb;
      box-shadow: 0 1px 3px rgba(0,0,0,0.08);
    }

    /* List View Layout */
    .pipeline-deals-list {
      display: flex;
      flex-direction: column;
      gap: 10px;
      margin-top: 16px;
    }
    .deal-pipeline-list-row {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius-md);
      padding: 14px 18px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      transition: all 0.2s ease;
      cursor: pointer;
      box-shadow: var(--shadow-sm);
    }
    .deal-pipeline-list-row:hover {
      border-color: #2563eb;
      box-shadow: var(--shadow-md);
      transform: translateY(-1px);
    }
    .deal-list-avatar {
      width: 38px;
      height: 38px;
      border-radius: 10px;
      background: rgba(37,99,235,0.1);
      color: #2563eb;
      font-weight: 800;
      font-size: 13px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    /* Kanban Multi-Stage Columns Layout */
    .pipeline-deals-kanban {
      display: grid;
      grid-template-columns: repeat(5, minmax(260px, 1fr));
      gap: 14px;
      overflow-x: auto;
      padding-bottom: 14px;
      margin-top: 16px;
    }
    .kanban-column {
      background: var(--bg-alt);
      border: 1px solid var(--border);
      border-radius: var(--radius-md);
      padding: 12px;
      display: flex;
      flex-direction: column;
      gap: 10px;
      min-height: 480px;
    }
    .kanban-col-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-bottom: 8px;
      border-bottom: 1px solid var(--border);
    }
    .kanban-col-title {
      font-size: 11.5px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: var(--text-main);
    }
    .kanban-col-badge {
      font-size: 11px;
      font-weight: 700;
      padding: 2px 7px;
      border-radius: 999px;
      background: rgba(37,99,235,0.1);
      color: #2563eb;
    }
    .kanban-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 12px;
      box-shadow: 0 1px 3px rgba(0,0,0,0.04);
      cursor: pointer;
      transition: all 0.18s ease;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .kanban-card:hover {
      border-color: #2563eb;
      box-shadow: var(--shadow-sm);
      transform: translateY(-2px);
    }
`;

// Insert CSS right before </style>
html = html.replace('  </style>', cssToInsert + '\n  </style>');

// 2. Add AI Win/Loss Rating to SALES_DEALS data
const targetDeal1Negotiation = `        negotiation: {
          aiPlaybook: {
            discountWarning: 'Nokia offering 10% discount but lacks local 24/7 sovereign support team. Do not lower price beyond 6.5%.',
            tradeOffStrategy: 'Defend price by bundling 3 months of priority SLA telemetry monitoring instead of direct fee concession.',
            targetCloseDate: 'Nov 28, 2026'
          },
          quickInputs: {
            finalConcessions: 'Offered 24/7 dedicated local engineer node instead of price discount. Client accepted in principle.',
            contractStatus: 'Legal review 90% completed'
          }
        },`;

const updatedDeal1Negotiation = `        negotiation: {
          aiPlaybook: {
            discountWarning: 'Nokia offering 10% discount but lacks local 24/7 sovereign support team. Do not lower price beyond 6.5%.',
            tradeOffStrategy: 'Defend price by bundling 3 months of priority SLA telemetry monitoring instead of direct fee concession.',
            targetCloseDate: 'Nov 28, 2026'
          },
          quickInputs: {
            finalConcessions: 'Offered 24/7 dedicated local engineer node instead of price discount. Client accepted in principle.',
            contractStatus: 'Legal review 90% completed'
          },
          winLossRating: {
            winProb: 78,
            lossProb: 22,
            confidence: '92% Model Confidence',
            winReasons: [
              'Executive sponsor (WE Technology Committee) officially endorsed sovereign in-country data residency architecture.',
              'Proposed budget (EGP 14.8M) fits within WE Q4 allocated telecom infrastructure CapEx envelope.',
              'Proven 15ms latency failover benchmark outperformed competitor legacy offerings during sandbox testing.',
              '24/7 dedicated local engineering support node meets NTRA critical infrastructure mandate.'
            ],
            lossReasons: [
              'Competitor (Nokia Egypt) attempting aggressive last-minute 10% price concession.',
              'Extended legal review cycle on sovereign IP liability clauses risks delaying target close date.'
            ],
            aiRecommendation: 'Enforce price guardrail at 6.5% discount. Counter competitor price cuts by offering 3 months bundled SLA telemetry rather than lowering top-line cash value.'
          }
        },`;

html = html.replace(targetDeal1Negotiation, updatedDeal1Negotiation);

// 3. Add helper function getAiWinLossRating(deal)
const helperCode = `
    let currentPipelineViewMode = 'grid'; // 'grid' | 'table' | 'list' | 'kanban'

    function getAiWinLossRating(deal) {
      if (deal.negotiation && deal.negotiation.winLossRating) {
        return deal.negotiation.winLossRating;
      }
      const fit = (deal.qualification && deal.qualification.aiReport && deal.qualification.aiReport.fitScore) || 85;
      let winProb = 75;
      if (deal.stage === 'won') winProb = 100;
      else if (deal.stage === 'lost') winProb = 0;
      else if (deal.stage === 'negotiation') winProb = 78;
      else if (deal.stage === 'proposal') winProb = 68;
      else if (deal.stage === 'discovery') winProb = 58;
      else if (deal.stage === 'qualification') winProb = 48;
      
      const lossProb = 100 - winProb;
      return {
        winProb: winProb,
        lossProb: lossProb,
        confidence: '89% Model Confidence',
        winReasons: [
          'High strategic fit (' + fit + '/100) aligned with client corporate objectives.',
          'Estimated budget (' + deal.estimatedBudget + ') within approved spending threshold.',
          'Differentiated technical architecture validated during pre-sales evaluation.'
        ],
        lossReasons: [
          'Competitor price pressure and aggressive discount discounting.',
          'Procurement milestone slippage during corporate compliance review.'
        ],
        aiRecommendation: 'Hold price firm. Focus on total cost of ownership (TCO) and rapid time-to-value rather than cash discounting.'
      };
    }

    function switchPipelineViewMode(mode) {
      currentPipelineViewMode = mode;
      const container = document.getElementById('dealdeckSubViewContainer');
      if (container) {
        renderSalesPipelineView(container, activePipelineStageFilter);
      }
    }
`;

// Insert helperCode before renderSalesPipelineView
html = html.replace('function renderSalesPipelineView(container, filterStage = \'all\') {', helperCode + '\n    function renderSalesPipelineView(container, filterStage = \'all\') {');

// 4. Update renderSalesPipelineView to support multiple views (Grid, Table, List, Kanban)
const oldPipelineRenderStart = `          <!-- Filter Pills -->
          <div style="display: flex; gap: 8px; flex-wrap: wrap; align-items: center; margin-top: 10px;">
            <span style="font-size: 11px; font-weight: 700; color: var(--text-muted); text-transform: uppercase;">View Filter:</span>
            <button class="reason-chip \${filterStage === 'all' ? 'selected' : ''}" onclick="filterPipelineStage('all')">All Deals (\${counts.total})</button>
            <button class="reason-chip \${filterStage === 'qualification' ? 'selected' : ''}" onclick="filterPipelineStage('qualification')">1. Qualification (\${counts.qualification})</button>
            <button class="reason-chip \${filterStage === 'discovery' ? 'selected' : ''}" onclick="filterPipelineStage('discovery')">2. Discovery (\${counts.discovery})</button>
            <button class="reason-chip \${filterStage === 'proposal' ? 'selected' : ''}" onclick="filterPipelineStage('proposal')">3. Proposal (\${counts.proposal})</button>
            <button class="reason-chip \${filterStage === 'negotiation' ? 'selected' : ''}" onclick="filterPipelineStage('negotiation')">4. Negotiation (\${counts.negotiation})</button>
            <button class="reason-chip \${filterStage === 'closure' ? 'selected' : ''}" onclick="filterPipelineStage('closure')">5. Closed Deals (\${counts.closure})</button>
          </div>
        </div>

        <!-- Deals Grid -->
        <div class="pipeline-deals-grid">
          \${filteredDeals.map(d => \`
            <div class="deal-pipeline-card">
              <div>
                <div class="deal-card-header">
                  <div>
                    <div style="font-size: 11px; font-weight: 800; text-transform: uppercase; color: var(--brand); margin-bottom: 2px;">
                      \${d.sector}
                    </div>
                    <div class="deal-account-name">\${d.account}</div>
                  </div>
                  <span class="\${d.stage === 'won' ? 'badge-pill-green' : (d.stage === 'lost' ? 'badge-pill-red' : 'badge-pill-green')}">
                    \${getStageDisplayName(d.stage)}
                  </span>
                </div>

                <div style="margin: 10px 0 6px 0; display: flex; align-items: center; justify-content: space-between; gap: 6px;">
                  <span class="badge-pill-blue" style="font-size: 10.5px; font-weight: 700; padding: 3px 8px;">Scope &amp; Objectives Defined</span>
                  <span style="font-size: 11px; color: var(--text-muted);">Click to inspect &rarr;</span>
                </div>

                <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 12px; font-size: 11.5px; color: var(--text-muted);">
                  <span>Owner: <b>\${d.owner}</b></span>
                  <span>Target: <b>\${d.target}</b></span>
                </div>
              </div>

              <div>
                <div class="deal-footer-row">
                  <div>
                    <span style="font-size: 10px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; display: block;">Estimated Budget</span>
                    <span class="deal-budget-badge">\${d.estimatedBudget}</span>
                  </div>
                  <button class="btn-action-primary" onclick="openStageConsole('\${d.id}')">
                    Stage Action Console &rarr;
                  </button>
                </div>
              </div>
            </div>
          \`).join('')}
        </div>
      \`;`;

const newPipelineRenderStart = `          <!-- Controls Toolbar: Stage Filters + View Mode Switcher -->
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
          </div>
        </div>

        <!-- Render Content by Active View Mode -->
        \${renderDealsByViewMode(filteredDeals, currentPipelineViewMode)}
      \`;`;

html = html.replace(oldPipelineRenderStart, newPipelineRenderStart);

// 5. Add renderDealsByViewMode implementation
const renderDealsByViewModeFn = `
    function renderDealsByViewMode(deals, mode) {
      if (mode === 'table') {
        return \`
          <div class="dealdeck-records-card" style="padding: 0; overflow: hidden; margin-top: 16px;">
            <div style="overflow-x: auto;">
              <table class="ws-table">
                <thead>
                  <tr>
                    <th>Account &amp; Sector</th>
                    <th>Opportunity Scope</th>
                    <th>Pipeline Stage</th>
                    <th>Estimated Budget</th>
                    <th>AI Win Probability</th>
                    <th>Deal Owner</th>
                    <th>Target Date</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  \${deals.map(d => {
                    const r = getAiWinLossRating(d);
                    return \`
                      <tr onclick="openStageConsole('\${d.id}')" style="cursor: pointer;">
                        <td>
                          <b>\${d.account}</b>
                          <div style="font-size: 11px; color: var(--text-muted); margin-top: 2px;">\${d.sector}</div>
                        </td>
                        <td>
                          <div style="font-weight: 600; color: var(--text-main); font-size: 13px;">\${d.title}</div>
                          <div style="font-size: 11px; color: var(--text-muted); margin-top: 2px;">Click to inspect details</div>
                        </td>
                        <td>
                          <span class="\${d.stage === 'won' ? 'badge-pill-green' : (d.stage === 'lost' ? 'badge-pill-red' : 'badge-pill-green')}">
                            \${getStageDisplayName(d.stage)}
                          </span>
                        </td>
                        <td><b style="color: #2563eb; font-size: 13.5px;">\${d.estimatedBudget}</b></td>
                        <td>
                          <div style="display: flex; align-items: center; gap: 8px;">
                            <div style="width: 50px; height: 6px; background: #e2e8f0; border-radius: 999px; overflow: hidden;">
                              <div style="width: \${r.winProb}%; height: 100%; background: #10b981;"></div>
                            </div>
                            <span style="font-size: 11.5px; font-weight: 800; color: #059669;">\${r.winProb}%</span>
                          </div>
                        </td>
                        <td>\${d.owner}</td>
                        <td>\${d.target}</td>
                        <td style="color: #2563eb; font-weight: 700;">Stage Action Console &rarr;</td>
                      </tr>
                    \`;
                  }).join('')}
                </tbody>
              </table>
            </div>
          </div>
        \`;
      } else if (mode === 'list') {
        return \`
          <div class="pipeline-deals-list">
            \${deals.map(d => {
              const r = getAiWinLossRating(d);
              return \`
                <div class="deal-pipeline-list-row" onclick="openStageConsole('\${d.id}')">
                  <div style="display: flex; align-items: center; gap: 14px; flex: 1.5; min-width: 240px;">
                    <div class="deal-list-avatar">\${d.account.substring(0, 2).toUpperCase()}</div>
                    <div>
                      <div style="font-weight: 700; font-size: 13.5px; color: var(--text-main);">\${d.account}</div>
                      <div style="font-size: 11.5px; color: var(--text-muted); margin-top: 2px;">\${d.title}</div>
                    </div>
                  </div>
                  <div style="flex: 0.8; min-width: 120px;">
                    <span class="\${d.stage === 'won' ? 'badge-pill-green' : (d.stage === 'lost' ? 'badge-pill-red' : 'badge-pill-green')}">
                      \${getStageDisplayName(d.stage)}
                    </span>
                  </div>
                  <div style="flex: 1; min-width: 130px;">
                    <div style="font-size: 10px; font-weight: 700; color: var(--text-muted); text-transform: uppercase;">Estimated Budget</div>
                    <div style="font-size: 13.5px; font-weight: 800; color: #2563eb;">\${d.estimatedBudget}</div>
                  </div>
                  <div style="flex: 1; min-width: 140px;">
                    <div style="font-size: 10px; font-weight: 700; color: var(--text-muted); text-transform: uppercase;">AI Win Probability</div>
                    <div style="display: flex; align-items: center; gap: 6px; margin-top: 3px;">
                      <div style="width: 50px; height: 6px; background: #e2e8f0; border-radius: 999px; overflow: hidden;">
                        <div style="width: \${r.winProb}%; height: 100%; background: #10b981;"></div>
                      </div>
                      <span style="font-size: 11.5px; font-weight: 800; color: #059669;">\${r.winProb}%</span>
                    </div>
                  </div>
                  <div style="flex: 0.9; min-width: 130px; font-size: 11.5px; color: var(--text-muted);">
                    <div>Owner: <b>\${d.owner}</b></div>
                    <div>Target: <b>\${d.target}</b></div>
                  </div>
                  <div>
                    <button class="btn-action-primary" onclick="event.stopPropagation(); openStageConsole('\${d.id}')">
                      Inspect &rarr;
                    </button>
                  </div>
                </div>
              \`;
            }).join('')}
          </div>
        \`;
      } else if (mode === 'kanban') {
        const stageDefs = [
          { key: 'qualification', title: '1. Qualification', count: SALES_DEALS.filter(d => d.stage === 'qualification').length },
          { key: 'discovery', title: '2. Discovery', count: SALES_DEALS.filter(d => d.stage === 'discovery').length },
          { key: 'proposal', title: '3. Proposal', count: SALES_DEALS.filter(d => d.stage === 'proposal').length },
          { key: 'negotiation', title: '4. Negotiation', count: SALES_DEALS.filter(d => d.stage === 'negotiation').length },
          { key: 'closure', title: '5. Closure (Won / Lost)', count: SALES_DEALS.filter(d => d.stage === 'won' || d.stage === 'lost').length }
        ];

        return \`
          <div class="pipeline-deals-kanban">
            \${stageDefs.map(s => {
              const colDeals = (s.key === 'closure')
                ? SALES_DEALS.filter(d => d.stage === 'won' || d.stage === 'lost')
                : SALES_DEALS.filter(d => d.stage === s.key);
              return \`
                <div class="kanban-column">
                  <div class="kanban-col-header">
                    <span class="kanban-col-title">\${s.title}</span>
                    <span class="kanban-col-badge">\${colDeals.length}</span>
                  </div>
                  <div style="display: flex; flex-direction: column; gap: 10px; overflow-y: auto;">
                    \${colDeals.length === 0 ? '<div style=\"font-size:11.5px; color:var(--text-muted); text-align:center; padding:20px 0;\">No active deals</div>' : ''}
                    \${colDeals.map(d => {
                      const r = getAiWinLossRating(d);
                      return \`
                        <div class="kanban-card" onclick="openStageConsole('\${d.id}')">
                          <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 6px;">
                            <span style="font-size: 10px; font-weight: 800; color: #2563eb; text-transform: uppercase;">\${d.sector}</span>
                            <span class="\${d.stage === 'won' ? 'badge-pill-green' : (d.stage === 'lost' ? 'badge-pill-red' : 'badge-pill-green')}" style="font-size: 9.5px; padding: 2px 6px;">
                              \${getStageDisplayName(d.stage)}
                            </span>
                          </div>
                          <div style="font-weight: 700; font-size: 12.5px; color: var(--text-main);">\${d.account}</div>
                          <div style="font-size: 11px; color: var(--text-muted); line-height: 1.3;">\${d.title}</div>
                          <div style="margin-top: 4px; padding-top: 6px; border-top: 1px solid var(--border); display: flex; justify-content: space-between; align-items: baseline;">
                            <span style="font-size: 12px; font-weight: 800; color: #2563eb;">\${d.estimatedBudget}</span>
                            <span style="font-size: 11px; font-weight: 700; color: #059669;">\${r.winProb}% Win</span>
                          </div>
                        </div>
                      \`;
                    }).join('')}
                  </div>
                </div>
              \`;
            }).join('')}
          </div>
        \`;
      }

      // Default: Grid View
      return \`
        <div class="pipeline-deals-grid">
          \${deals.map(d => {
            const r = getAiWinLossRating(d);
            return \`
              <div class="deal-pipeline-card">
                <div>
                  <div class="deal-card-header">
                    <div>
                      <div style="font-size: 11px; font-weight: 800; text-transform: uppercase; color: var(--brand); margin-bottom: 2px;">
                        \${d.sector}
                      </div>
                      <div class="deal-account-name">\${d.account}</div>
                    </div>
                    <span class="\${d.stage === 'won' ? 'badge-pill-green' : (d.stage === 'lost' ? 'badge-pill-red' : 'badge-pill-green')}">
                      \${getStageDisplayName(d.stage)}
                    </span>
                  </div>

                  <div style="font-size: 12.5px; font-weight: 600; color: var(--text-main); margin: 8px 0 4px 0;">
                    \${d.title}
                  </div>

                  <div style="margin: 6px 0 8px 0; display: flex; align-items: center; justify-content: space-between; gap: 6px;">
                    <span style="font-size: 11px; font-weight: 700; color: #059669; background: rgba(16,185,129,0.1); padding: 2px 7px; border-radius: 999px;">
                      AI Win Prob: \${r.winProb}%
                    </span>
                    <span style="font-size: 11px; color: var(--text-muted);">Click to inspect &rarr;</span>
                  </div>

                  <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 10px; font-size: 11.5px; color: var(--text-muted);">
                    <span>Owner: <b>\${d.owner}</b></span>
                    <span>Target: <b>\${d.target}</b></span>
                  </div>
                </div>

                <div>
                  <div class="deal-footer-row">
                    <div>
                      <span style="font-size: 10px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; display: block;">Estimated Budget</span>
                      <span class="deal-budget-badge">\${d.estimatedBudget}</span>
                    </div>
                    <button class="btn-action-primary" onclick="openStageConsole('\${d.id}')">
                      Stage Action Console &rarr;
                    </button>
                  </div>
                </div>
              </div>
            \`;
          }).join('')}
        </div>
      \`;
    }
`;

// Insert renderDealsByViewModeFn right before openStageConsole
html = html.replace('function openStageConsole(dealId) {', renderDealsByViewModeFn + '\n    function openStageConsole(dealId) {');

// 6. Upgrade Stage 4 (Negotiation) in openStageConsole to show Win/Loss Probability & Stated Reasons
const oldStage4Block = `      } else if (deal.stage === 'negotiation') {
        const pb = deal.negotiation.aiPlaybook;
        stageContent = \`
          <!-- Stage 4: AI Negotiation Playbook -->
          <div style="background: var(--bg-alt); border: 1px solid var(--border); border-radius: 12px; padding: 18px; margin-bottom: 18px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
              <h4 style="margin: 0; font-size: 15px;">AI Dynamic Negotiation Playbook</h4>
              <span class="badge-pill-green">Active Review</span>
            </div>

            <div style="padding: 12px; background: rgba(37,99,235,0.06); border-left: 3px solid #2563eb; border-radius: 0 8px 8px 0; margin-bottom: 12px; font-size: 12.5px;">
              <b style="color: #2563eb;">Discount Guardrail:</b> \${pb.discountWarning || 'Hold firm on price. Client recognizes value in local sovereign support node.'}
            </div>

            <div style="padding: 12px; background: var(--surface); border: 1px solid var(--border); border-radius: 8px; font-size: 12.5px;">
              <b style="color: var(--text-main);">Value-Add Concession Strategy:</b>
              <p style="margin: 4px 0 0 0; color: var(--text-muted);">\${pb.tradeOffStrategy || 'Offer 3 months extended telemetry support rather than cutting cash contract value.'}</p>
            </div>
          </div>`;

const newStage4Block = `      } else if (deal.stage === 'negotiation') {
        const pb = (deal.negotiation && deal.negotiation.aiPlaybook) || {};
        const rating = getAiWinLossRating(deal);
        stageContent = \`
          <!-- Stage 4: AI Win / Loss Probability Engine & Stated Reasons -->
          <div style="background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 18px; margin-bottom: 18px; box-shadow: var(--shadow-sm);">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; flex-wrap: wrap; gap: 10px;">
              <div>
                <h4 style="margin: 0; font-size: 15px; color: var(--text-main); display: flex; align-items: center; gap: 8px;">
                  AI Win / Loss Probability Rating Engine
                  <span class="badge-pill-blue" style="font-size: 10.5px; padding: 2px 8px;">Predictive Analytics</span>
                </h4>
                <div style="font-size: 12px; color: var(--text-muted); margin-top: 3px;">
                  Real-time machine learning inference based on technical diligence, margin policy, competitor bids, and executive sentiment.
                </div>
              </div>
              <div style="display: flex; align-items: center; gap: 8px;">
                <span style="font-size: 11px; font-weight: 700; color: #10b981; background: rgba(16,185,129,0.1); padding: 4px 10px; border-radius: 999px;">
                  \${rating.confidence || '92% Model Confidence'}
                </span>
              </div>
            </div>

            <!-- Probability Meter Dual-Gauge -->
            <div style="background: var(--bg-alt); padding: 14px 16px; border-radius: 10px; border: 1px solid var(--border); margin-bottom: 16px;">
              <div style="display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 8px;">
                <div style="display: flex; align-items: baseline; gap: 6px;">
                  <span style="font-size: 24px; font-weight: 800; color: #059669;">\${rating.winProb}%</span>
                  <span style="font-size: 12px; font-weight: 700; color: #059669; text-transform: uppercase;">Win Probability</span>
                </div>
                <div style="display: flex; align-items: baseline; gap: 6px;">
                  <span style="font-size: 24px; font-weight: 800; color: #dc2626;">\${rating.lossProb}%</span>
                  <span style="font-size: 12px; font-weight: 700; color: #dc2626; text-transform: uppercase;">Loss Risk</span>
                </div>
              </div>
              
              <!-- Split Bar Gauge -->
              <div style="height: 12px; width: 100%; background: #fee2e2; border-radius: 999px; overflow: hidden; display: flex;">
                <div style="width: \${rating.winProb}%; height: 100%; background: linear-gradient(90deg, #2563eb, #10b981); border-radius: 999px 0 0 999px;"></div>
                <div style="width: \${rating.lossProb}%; height: 100%; background: #ef4444; border-radius: 0 999px 999px 0;"></div>
              </div>
            </div>

            <!-- Reasons Grid: Win Drivers vs Loss Risk Factors -->
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-bottom: 14px;">
              <!-- Win Drivers -->
              <div style="background: rgba(16,185,129,0.05); border: 1px solid rgba(16,185,129,0.25); border-radius: 10px; padding: 14px;">
                <div style="display: flex; align-items: center; gap: 6px; margin-bottom: 8px;">
                  <span style="color: #059669; font-weight: 800; font-size: 11.5px; text-transform: uppercase; letter-spacing: 0.04em;">
                    &check; Key Reasons Driving Win Probability
                  </span>
                </div>
                <ul style="margin: 0; padding-left: 18px; font-size: 12px; color: var(--text-main); line-height: 1.6;">
                  \${rating.winReasons.map(r => \`<li style="margin-bottom: 4px;">\${r}</li>\`).join('')}
                </ul>
              </div>

              <!-- Loss Risk Factors -->
              <div style="background: rgba(239,68,68,0.05); border: 1px solid rgba(239,68,68,0.25); border-radius: 10px; padding: 14px;">
                <div style="display: flex; align-items: center; gap: 6px; margin-bottom: 8px;">
                  <span style="color: #dc2626; font-weight: 800; font-size: 11.5px; text-transform: uppercase; letter-spacing: 0.04em;">
                    &bull; Key Risk Factors Driving Loss Probability
                  </span>
                </div>
                <ul style="margin: 0; padding-left: 18px; font-size: 12px; color: var(--text-main); line-height: 1.6;">
                  \${rating.lossReasons.map(r => \`<li style="margin-bottom: 4px;">\${r}</li>\`).join('')}
                </ul>
              </div>
            </div>

            <!-- Playbook Tactical Recommendation -->
            <div style="padding: 12px 14px; background: rgba(37,99,235,0.06); border-left: 3px solid #2563eb; border-radius: 0 8px 8px 0; font-size: 12.5px;">
              <b style="color: #2563eb;">AI Tactical Playbook Countermeasure:</b>
              <div style="margin-top: 4px; color: var(--text-main); line-height: 1.5;">\${rating.aiRecommendation || pb.tradeOffStrategy || 'Hold price firm. Focus on total cost of ownership (TCO) and rapid time-to-value rather than discounting.'}</div>
            </div>
          </div>\`;`;

if (html.includes(oldStage4Block)) {
  html = html.replace(oldStage4Block, newStage4Block);
  console.log('Stage 4 Negotiation block updated successfully.');
} else {
  console.log('Warning: oldStage4Block not found, checking regex replacement...');
  html = html.replace(/} else if \(deal\.stage === 'negotiation'\) {[\s\S]*?<!-- Stage 4 Closure Decision -->/, newStage4Block + '\n\n          <!-- Stage 4 Closure Decision -->');
}

// 7. Write updated index.html and sync copy
fs.writeFileSync('index.html', html, 'utf8');
fs.writeFileSync('Business360_Six_Sections_Mockup.html', html, 'utf8');

console.log('Successfully written index.html and synchronized Business360_Six_Sections_Mockup.html!');
