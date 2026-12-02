const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

const overviewStartMarker = '<div id="dealdeckOverviewContainer">';
const overviewEndMarker = '<div id="dealdeckSubViewContainer"';

const sIdx = html.indexOf(overviewStartMarker);
const eIdx = html.indexOf(overviewEndMarker);

if (sIdx === -1 || eIdx === -1) {
  console.error('dealdeckOverviewContainer or dealdeckSubViewContainer not found!');
  process.exit(1);
}

const currentOverview = html.substring(sIdx + overviewStartMarker.length, eIdx);

// Let's create the new dealdeckOverviewContainer content:
const newSalesModuleDashboard = `
            <!-- ======================================================
                 DEDICATED SALES MODULE DASHBOARD OVERVIEW
                 Grounded in GrowthOS Initial Scope Section 03 & 04
                 ====================================================== -->
            <div id="salesModuleDashboard" style="display: none;">
              
              <!-- ROW 1: 4 Executive Sales KPIs -->
              <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 14px; margin-bottom: 22px;">
                
                <div class="card-kpi-white">
                  <div class="kpi-top-row">
                    <div class="icon-box" style="background: rgba(37,99,235,0.1); color: #2563eb; border-color: rgba(37,99,235,0.2);">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>
                    </div>
                    <span class="badge-pill-green">+14.2% QoQ</span>
                  </div>
                  <div class="kpi-lbl" style="margin-top: 10px;">Active Pipeline Budget</div>
                  <div class="kpi-val" style="font-size: 24px; font-weight: 800; color: #2563eb;">EGP 24.8M</div>
                  <div class="kpi-compare">Weighted Forecast: EGP 11.6M</div>
                </div>

                <div class="card-kpi-white">
                  <div class="kpi-top-row">
                    <div class="icon-box" style="background: rgba(16,185,129,0.1); color: #10b981; border-color: rgba(16,185,129,0.2);">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                    </div>
                    <span class="badge-pill-green">Verified</span>
                  </div>
                  <div class="kpi-lbl" style="margin-top: 10px;">BANT Qualification Health</div>
                  <div class="kpi-val" style="font-size: 24px; font-weight: 800; color: #10b981;">84.2%</div>
                  <div class="kpi-compare">Budget &bull; Authority &bull; Need &bull; Timeline</div>
                </div>

                <div class="card-kpi-white">
                  <div class="kpi-top-row">
                    <div class="icon-box" style="background: rgba(79,70,229,0.1); color: #4f46e5; border-color: rgba(79,70,229,0.2);">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg>
                    </div>
                    <span class="badge-pill-green">+10.4%</span>
                  </div>
                  <div class="kpi-lbl" style="margin-top: 10px;">Commercial Win Rate</div>
                  <div class="kpi-val" style="font-size: 24px; font-weight: 800; color: var(--text-main);">68.4%</div>
                  <div class="kpi-compare">Vs 58% baseline &bull; Closed deals</div>
                </div>

                <div class="card-kpi-white">
                  <div class="kpi-top-row">
                    <div class="icon-box" style="background: rgba(217,119,6,0.1); color: #d97706; border-color: rgba(217,119,6,0.2);">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                    </div>
                    <span class="badge-pill-green">-4.2 Days</span>
                  </div>
                  <div class="kpi-lbl" style="margin-top: 10px;">Average Deal Velocity</div>
                  <div class="kpi-val" style="font-size: 24px; font-weight: 800; color: var(--text-main);">24.2 Days</div>
                  <div class="kpi-compare">Lead creation to signed contract</div>
                </div>

              </div>

              <!-- ROW 2: Pipeline Conversion Funnel & Stage Velocity + AI Win/Loss & Qualification Drivers -->
              <div style="display: grid; grid-template-columns: 1.25fr 1fr; gap: 16px; margin-bottom: 22px;">
                
                <!-- CARD A: Pipeline Funnel & Stage Velocity -->
                <div class="dealdeck-records-card" style="margin-bottom: 0;">
                  <div class="ws-table-toolbar" style="margin-bottom: 16px;">
                    <div>
                      <h3 style="font-size: 16px;">Pipeline Stage Funnel &amp; Velocity</h3>
                      <span style="font-size: 12px; color: var(--text-muted);">Deal volume, budget progression, and stage advance rates</span>
                    </div>
                    <button class="btn-action-primary" onclick="selectSidebarItem(document.querySelector('#sidebarNavMenu [data-item-id=pipeline]'), 'pipeline')">
                      Open Pipeline &amp; Proposals &rarr;
                    </button>
                  </div>

                  <div style="display: flex; flex-direction: column; gap: 10px;">
                    
                    <!-- Stage 1 -->
                    <div style="background: var(--bg-alt); border: 1px solid var(--border-subtle); border-radius: 10px; padding: 10px 14px; display: flex; justify-content: space-between; align-items: center;">
                      <div>
                        <div style="font-size: 12px; font-weight: 700; color: #2563eb;">1. Lead &amp; Qualification</div>
                        <div style="font-size: 11px; color: var(--text-muted);">Initial qualification &bull; BANT scoring</div>
                      </div>
                      <div style="text-align: right;">
                        <div style="font-size: 13px; font-weight: 800; color: var(--text-main);">EGP 4,200,000</div>
                        <div style="font-size: 11px; color: #15803d; font-weight: 600;">5 Deals &bull; 72% Advance Rate</div>
                      </div>
                    </div>

                    <!-- Stage 2 -->
                    <div style="background: var(--bg-alt); border: 1px solid var(--border-subtle); border-radius: 10px; padding: 10px 14px; display: flex; justify-content: space-between; align-items: center;">
                      <div>
                        <div style="font-size: 12px; font-weight: 700; color: #0f766e;">2. Discovery &amp; Scope</div>
                        <div style="font-size: 11px; color: var(--text-muted);">Customer pain points vs target requirements</div>
                      </div>
                      <div style="text-align: right;">
                        <div style="font-size: 13px; font-weight: 800; color: var(--text-main);">EGP 5,800,000</div>
                        <div style="font-size: 11px; color: #15803d; font-weight: 600;">4 Deals &bull; 81% Advance Rate</div>
                      </div>
                    </div>

                    <!-- Stage 3 -->
                    <div style="background: var(--bg-alt); border: 1px solid var(--border-subtle); border-radius: 10px; padding: 10px 14px; display: flex; justify-content: space-between; align-items: center;">
                      <div>
                        <div style="font-size: 12px; font-weight: 700; color: #7c3aed;">3. Proposal &amp; Pricing</div>
                        <div style="font-size: 11px; color: var(--text-muted);">Commercial versions &amp; discount governance</div>
                      </div>
                      <div style="text-align: right;">
                        <div style="font-size: 13px; font-weight: 800; color: var(--text-main);">EGP 6,500,000</div>
                        <div style="font-size: 11px; color: #15803d; font-weight: 600;">4 Deals &bull; 65% Advance Rate</div>
                      </div>
                    </div>

                    <!-- Stage 4 -->
                    <div style="background: var(--bg-alt); border: 1px solid var(--border-subtle); border-radius: 10px; padding: 10px 14px; display: flex; justify-content: space-between; align-items: center;">
                      <div>
                        <div style="font-size: 12px; font-weight: 700; color: #d97706;">4. Negotiation &amp; Security</div>
                        <div style="font-size: 11px; color: var(--text-muted);">Security SLA review &amp; legal finalization</div>
                      </div>
                      <div style="text-align: right;">
                        <div style="font-size: 13px; font-weight: 800; color: var(--text-main);">EGP 4,700,000</div>
                        <div style="font-size: 11px; color: #15803d; font-weight: 600;">3 Deals &bull; 84% Advance Rate</div>
                      </div>
                    </div>

                    <!-- Stage 5 -->
                    <div style="background: var(--bg-alt); border: 1px solid var(--border-subtle); border-radius: 10px; padding: 10px 14px; display: flex; justify-content: space-between; align-items: center;">
                      <div>
                        <div style="font-size: 12px; font-weight: 700; color: #15803d;">5. Won &amp; Delivery Handoff</div>
                        <div style="font-size: 11px; color: var(--text-muted);">Automatic conversion to executable delivery projects</div>
                      </div>
                      <div style="text-align: right;">
                        <div style="font-size: 13px; font-weight: 800; color: #15803d;">EGP 3,600,000</div>
                        <div style="font-size: 11px; color: #15803d; font-weight: 600;">2 Deals &bull; 100% Converted</div>
                      </div>
                    </div>

                  </div>
                </div>

                <!-- CARD B: AI Win/Loss & Qualification Drivers -->
                <div class="dealdeck-records-card" style="margin-bottom: 0; display: flex; flex-direction: column; justify-content: space-between;">
                  <div>
                    <div class="ws-table-toolbar" style="margin-bottom: 14px;">
                      <div>
                        <h3 style="font-size: 16px;">AI Win / Loss &amp; Qualification Drivers</h3>
                        <span style="font-size: 12px; color: var(--text-muted);">Empirical success factors and risk friction analysis</span>
                      </div>
                    </div>

                    <!-- Win Drivers -->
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
                    </div>
                  </div>

                  <!-- Footer Buttons -->
                  <div style="display: flex; gap: 8px; margin-top: 14px; padding-top: 12px; border-top: 1px solid var(--border-subtle);">
                    <button class="btn-back" style="flex: 1;" onclick="selectSidebarItem(document.querySelector('#sidebarNavMenu [data-item-id=winloss]'), 'winloss')">
                      Win / Loss Learning &rarr;
                    </button>
                    <button class="btn-back" style="flex: 1;" onclick="selectSidebarItem(document.querySelector('#sidebarNavMenu [data-item-id=assistant]'), 'assistant')">
                      AI Opportunity Assistant &rarr;
                    </button>
                  </div>

                </div>

              </div>

              <!-- ROW 3: High-Priority Opportunities Action Deck -->
              <div class="dealdeck-records-card">
                <div class="ws-table-toolbar">
                  <div>
                    <h3 style="font-size: 16px;">Priority Active Opportunities &bull; Action Deck</h3>
                    <span style="font-size: 12px; color: var(--text-muted);">Active deals requiring sales rep intervention, BANT readiness verification, and stage movement</span>
                  </div>
                  <div style="display: flex; gap: 10px; align-items: center;">
                    <button class="btn-action-primary" onclick="openCreateLeadModal()">
                      &plus; New Opportunity
                    </button>
                    <button class="btn-back" onclick="selectSidebarItem(document.querySelector('#sidebarNavMenu [data-item-id=pipeline]'), 'pipeline')">
                      Open Full Pipeline &rarr;
                    </button>
                  </div>
                </div>

                <div style="overflow-x: auto;">
                  <table class="ws-table">
                    <thead>
                      <tr>
                        <th>Customer Account</th>
                        <th>Strategic Solution Title</th>
                        <th>Stage</th>
                        <th>Estimated Budget</th>
                        <th>BANT Readiness</th>
                        <th>Win Probability</th>
                        <th>Recommended Next Action</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td><b>Telecom Egypt (WE)</b></td>
                        <td>Core 5G Network Orchestration &amp; Automation</td>
                        <td><span class="badge-pill-green">Negotiation</span></td>
                        <td><b style="color: #2563eb;">EGP 14,800,000</b></td>
                        <td><b style="color: #15803d;">92% High Fit</b></td>
                        <td><span class="badge-pill-green">84% Win Prob</span></td>
                        <td style="font-size: 12px; color: var(--text-muted);">Executive SLA redundancy sign-off review</td>
                        <td><button class="btn-action-primary" onclick="openStageConsole('deal-1')">Inspect &rarr;</button></td>
                      </tr>
                      <tr>
                        <td><b>Commercial International Bank (CIB)</b></td>
                        <td>Digital Payments Security Gateway &amp; Fraud Engine</td>
                        <td><span class="badge-pill-green">Proposal Sent</span></td>
                        <td><b style="color: #2563eb;">EGP 8,400,000</b></td>
                        <td><b style="color: #15803d;">88% High Fit</b></td>
                        <td><span class="badge-pill-green">76% Win Prob</span></td>
                        <td style="font-size: 12px; color: var(--text-muted);">Deliver presales security POC workshop</td>
                        <td><button class="btn-action-primary" onclick="openStageConsole('deal-2')">Inspect &rarr;</button></td>
                      </tr>
                      <tr>
                        <td><b>National Bank of Egypt (NBE)</b></td>
                        <td>Automated Instant Payment Disaster Recovery Cluster</td>
                        <td><span class="badge-pill-green">Discovery</span></td>
                        <td><b style="color: #2563eb;">EGP 4,200,000</b></td>
                        <td><b style="color: #15803d;">84% High Fit</b></td>
                        <td><span class="badge-pill-green">72% Win Prob</span></td>
                        <td style="font-size: 12px; color: var(--text-muted);">Complete client pain points diagnosis</td>
                        <td><button class="btn-action-primary" onclick="openStageConsole('deal-3')">Inspect &rarr;</button></td>
                      </tr>
                      <tr>
                        <td><b>Elsewedy Electric</b></td>
                        <td>Industrial Telemetry &amp; Smart Grid Telemetry Modernization</td>
                        <td><span class="badge-pill-green">Lead (Unqualified)</span></td>
                        <td><b style="color: #2563eb;">EGP 3,800,000</b></td>
                        <td><b style="color: #d97706;">78% In Review</b></td>
                        <td><span class="badge-pill-green">65% Win Prob</span></td>
                        <td style="font-size: 12px; color: var(--text-muted);">Verify BANT authority &amp; budget sponsor</td>
                        <td><button class="btn-action-primary" onclick="openStageConsole('deal-4')">Inspect &rarr;</button></td>
                      </tr>
                    </tbody>
                  </table>
                </div>

              </div>

            </div>
`;

// Clean currentOverview of salesPipelineOverviewSection and wrap it in genericModuleDashboard
let genericDashboardContent = currentOverview.replace(/<!-- ======================================================\s*SALES PIPELINE STAGES &amp; OPPORTUNITY STEPPER RIBBON[\s\S]*?<!-- ======================================================\s*DEDICATED FULL-SCREEN STAGE ACTION CONSOLE MODAL/g, '<!-- Stage Action Console Modal');

// If the stepper wasn't replaced by above regex, let's remove salesPipelineOverviewSection specifically:
genericDashboardContent = genericDashboardContent.replace(/<div class="dealdeck-records-card" id="salesPipelineOverviewSection"[\s\S]*?<\/div>\s*<\/div>\s*<\/div>/, '');

const newOverviewContainerContent = `
            ${newSalesModuleDashboard}

            <!-- ======================================================
                 GENERIC MODULE DASHBOARD OVERVIEW (FOR OTHER MODULES)
                 ====================================================== -->
            <div id="genericModuleDashboard" style="display: none;">
              ${genericDashboardContent.trim()}
            </div>
`;

const updatedHtml = html.substring(0, sIdx + overviewStartMarker.length) + newOverviewContainerContent + html.substring(eIdx);

fs.writeFileSync('index.html', updatedHtml, 'utf8');
console.log('dealdeckOverviewContainer successfully updated with salesModuleDashboard and genericModuleDashboard!');
