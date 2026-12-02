const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');

const execStart = html.indexOf('<div id="pageExecutive"');
const execEnd = html.indexOf('<div id="pageWorkspace"');

if (execStart === -1 || execEnd === -1) {
  console.error('pageExecutive or pageWorkspace not found!');
  process.exit(1);
}

const newPageExecutive = `<div id="pageExecutive" class="exec-overview-page">
      
      <!-- Top Banner Summary -->
      <div class="exec-header-banner">
        <div class="exec-banner-top">
          <div>
            <div style="font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.12em; color: var(--color-exec); margin-bottom: 4px;">
              Executive Control Tower &bull; Continuous Cross-Domain Monitoring
            </div>
            <h1>5-Module Enterprise Command Cockpit</h1>
            <p style="color: var(--text-muted); font-size: 14px; margin-top: 4px;">
              Continuous company monitoring connecting sales pipeline, delivery adherence, operations SLA, cashflow runway, and CapEx investment planning into one unified operating model.
            </p>
          </div>
          <button class="btn-back" onclick="navigateTo('home')">
            <span>&larr; Back to Simple Modules</span>
          </button>
        </div>

        <!-- 5 Macro KPIs -->
        <div class="exec-macro-strip">
          <div class="exec-macro-card" style="--macro-color: var(--color-sales);" onclick="scrollToSec('sec-sales')">
            <div class="exec-macro-mod">Sales &amp; Opportunity</div>
            <div class="exec-macro-lbl">Active Pipeline</div>
            <div class="exec-macro-val">EGP 24.8M</div>
            <div class="exec-macro-sub">Weighted EGP 11.6M &bull; 68.4% Win Rate</div>
          </div>

          <div class="exec-macro-card" style="--macro-color: var(--color-projects);" onclick="scrollToSec('sec-projects')">
            <div class="exec-macro-mod">Projects &amp; Delivery</div>
            <div class="exec-macro-lbl">Committed Value</div>
            <div class="exec-macro-val">EGP 29.4M</div>
            <div class="exec-macro-sub">18 Active Contracts &bull; 86.2% On-Track</div>
          </div>

          <div class="exec-macro-card" style="--macro-color: var(--color-ops);" onclick="scrollToSec('sec-operations')">
            <div class="exec-macro-mod">Operations &amp; SLA</div>
            <div class="exec-macro-lbl">SLA Performance</div>
            <div class="exec-macro-val">98.4%</div>
            <div class="exec-macro-sub">CSAT 4.8 / 5.0 &bull; 34 Live Nodes</div>
          </div>

          <div class="exec-macro-card" style="--macro-color: var(--color-cash);" onclick="scrollToSec('sec-cashflow')">
            <div class="exec-macro-mod">Cash-Flow &amp; Treasury</div>
            <div class="exec-macro-lbl">Liquid Treasury</div>
            <div class="exec-macro-val">EGP 6.2M</div>
            <div class="exec-macro-sub">+EGP 840K 13-Wk Net &bull; 8.4 Mo Runway</div>
          </div>

          <div class="exec-macro-card" style="--macro-color: var(--color-invest);" onclick="scrollToSec('sec-investment')">
            <div class="exec-macro-mod">Investment &amp; CapEx</div>
            <div class="exec-macro-lbl">CapEx Deployed</div>
            <div class="exec-macro-val">EGP 12.5M</div>
            <div class="exec-macro-sub">24.6% Target IRR &bull; 10% Profit Met</div>
          </div>
        </div>
      </div>

      <!-- SECTION 1: SALES -->
      <section class="exec-module-section" id="sec-sales" style="--sec-color: var(--color-sales);">
        <div class="exec-sec-header">
          <div class="exec-sec-title-group">
            <div class="exec-sec-icon-box">&#9672;</div>
            <div>
              <h2>Sales &amp; Opportunity Intelligence</h2>
              <p>Continuous lead lifecycle tracking, BANT deal readiness, stage velocity, and structured AI win/loss drivers.</p>
            </div>
          </div>
          <button class="btn-open-workspace" onclick="openModule('sales')">
            <span>Open Sales Workspace</span>
            <span>&rarr;</span>
          </button>
        </div>

        <div class="exec-sec-kpis">
          <div class="sec-kpi-item">
            <div class="sec-kpi-lbl">Total Active Pipeline</div>
            <div class="sec-kpi-val">EGP 24.8M</div>
            <div class="sec-kpi-sub">Weighted Forecast: EGP 11.6M</div>
          </div>
          <div class="sec-kpi-item">
            <div class="sec-kpi-lbl">BANT Qualification Health</div>
            <div class="sec-kpi-val">84.2%</div>
            <div class="sec-kpi-sub">Average readiness across 18 deals</div>
          </div>
          <div class="sec-kpi-item">
            <div class="sec-kpi-lbl">Commercial Win Rate</div>
            <div class="sec-kpi-val">68.4%</div>
            <div class="sec-kpi-sub">+10.4% vs 58% baseline</div>
          </div>
          <div class="sec-kpi-item">
            <div class="sec-kpi-lbl">Average Cycle Velocity</div>
            <div class="sec-kpi-val">24.2 Days</div>
            <div class="sec-kpi-sub">8 Enterprise deals in late stages</div>
          </div>
        </div>

        <!-- Business Intelligence Summary -->
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 14px;">
          <div style="background: var(--bg-alt); border: 1px solid var(--border-subtle); border-radius: 14px; padding: 16px 20px;">
            <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; color: var(--color-sales); letter-spacing: 0.06em; margin-bottom: 8px;">
              5-Stage Conversion &amp; Velocity Funnel
            </div>
            <div style="font-size: 12.5px; color: var(--text-main); display: flex; flex-direction: column; gap: 6px;">
              <div style="display: flex; justify-content: space-between;">
                <span>1. Lead &amp; Qualification</span>
                <b>5 Deals &bull; EGP 4.2M (72% advance)</b>
              </div>
              <div style="display: flex; justify-content: space-between;">
                <span>2. Discovery &amp; Scope</span>
                <b>4 Deals &bull; EGP 5.8M (81% advance)</b>
              </div>
              <div style="display: flex; justify-content: space-between;">
                <span>3. Proposal &amp; Pricing</span>
                <b>4 Deals &bull; EGP 6.5M (65% advance)</b>
              </div>
              <div style="display: flex; justify-content: space-between;">
                <span>4. Negotiation &amp; Security</span>
                <b>3 Deals &bull; EGP 4.7M (84% advance)</b>
              </div>
              <div style="display: flex; justify-content: space-between;">
                <span>5. Won &amp; Delivery Handoff</span>
                <b style="color: #15803d;">2 Deals &bull; EGP 3.6M (100% active)</b>
              </div>
            </div>
          </div>

          <div style="background: var(--bg-alt); border: 1px solid var(--border-subtle); border-radius: 14px; padding: 16px 20px;">
            <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; color: var(--color-sales); letter-spacing: 0.06em; margin-bottom: 8px;">
              Priority Active Deal &amp; AI Intelligence
            </div>
            <div style="margin-bottom: 6px;">
              <span style="font-weight: 700; font-size: 13.5px; color: var(--text-main);">Telecom Egypt (WE) &bull; Core 5G Network Orchestration</span>
              <div style="font-size: 12px; color: var(--color-sales); font-weight: 700; margin-top: 2px;">EGP 14,800,000 &bull; Stage: Negotiation (84% Win Probability)</div>
            </div>
            <p style="font-size: 12px; color: var(--text-muted); line-height: 1.45; margin: 0;">
              AI Presales Alert: Proposal v2.4 approved with 6.5% discount. C-Suite sponsor engaged. Local sovereign 24/7 SLA redundancy node neutralizes competitor pricing undercut.
            </p>
          </div>
        </div>
      </section>

      <!-- SECTION 2: PROJECTS -->
      <section class="exec-module-section" id="sec-projects" style="--sec-color: var(--color-projects);">
        <div class="exec-sec-header">
          <div class="exec-sec-title-group">
            <div class="exec-sec-icon-box">&#9638;</div>
            <div>
              <h2>Project Delivery &amp; Margin Realization</h2>
              <p>Milestone execution tracking, deliverable dependencies, WBS cost realization, and commercial billing unlocks.</p>
            </div>
          </div>
          <button class="btn-open-workspace" onclick="openModule('projects')">
            <span>Open Delivery Workspace</span>
            <span>&rarr;</span>
          </button>
        </div>

        <div class="exec-sec-kpis">
          <div class="sec-kpi-item">
            <div class="sec-kpi-lbl">Committed Delivery Value</div>
            <div class="sec-kpi-val">EGP 29.4M</div>
            <div class="sec-kpi-sub">18 Active Client Contracts</div>
          </div>
          <div class="sec-kpi-item">
            <div class="sec-kpi-lbl">Milestone Adherence Rate</div>
            <div class="sec-kpi-val">86.2%</div>
            <div class="sec-kpi-sub">15 On-track &bull; 2 In review &bull; 1 Flagged</div>
          </div>
          <div class="sec-kpi-item">
            <div class="sec-kpi-lbl">Realized Project Margin</div>
            <div class="sec-kpi-val">32.4%</div>
            <div class="sec-kpi-sub">&uarr; +4.4% vs 28.0% Hurdle Rate</div>
          </div>
          <div class="sec-kpi-item">
            <div class="sec-kpi-lbl">Critical Path Health</div>
            <div class="sec-kpi-val">94.0%</div>
            <div class="sec-kpi-sub">Zero fatal delivery blockers</div>
          </div>
        </div>

        <!-- Business Intelligence Summary -->
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 14px;">
          <div style="background: var(--bg-alt); border: 1px solid var(--border-subtle); border-radius: 14px; padding: 16px 20px;">
            <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; color: var(--color-projects); letter-spacing: 0.06em; margin-bottom: 8px;">
              Active Delivery Progress &amp; Key Contracts
            </div>
            <div style="font-size: 12.5px; color: var(--text-main); display: flex; flex-direction: column; gap: 6px;">
              <div style="display: flex; justify-content: space-between;">
                <span>Project Atlas Phase 2 (Telecom Egypt)</span>
                <b>78% Complete &bull; On Track</b>
              </div>
              <div style="display: flex; justify-content: space-between;">
                <span>CIB Sovereign Cyber Vault</span>
                <b>Milestone 3 Due Dec 20 &bull; Green</b>
              </div>
              <div style="display: flex; justify-content: space-between;">
                <span>Misr Gov Interoperability Gateway</span>
                <b>62% Complete &bull; Q1 Delivery</b>
              </div>
            </div>
          </div>

          <div style="background: var(--bg-alt); border: 1px solid var(--border-subtle); border-radius: 14px; padding: 16px 20px;">
            <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; color: var(--color-projects); letter-spacing: 0.06em; margin-bottom: 8px;">
              Milestone Invoicing &amp; Cashflow Handoff
            </div>
            <div style="margin-bottom: 4px;">
              <span style="font-weight: 700; font-size: 13.5px; color: var(--text-main);">EGP 8.2M Collections Unlock Horizon</span>
            </div>
            <p style="font-size: 12px; color: var(--text-muted); line-height: 1.45; margin: 0;">
              Next scheduled milestone handovers over the coming 30 days trigger immediate client acceptance sign-offs, releasing EGP 8.2M into Cashflow accounts receivable.
            </p>
          </div>
        </div>
      </section>

      <!-- SECTION 3: OPERATIONS -->
      <section class="exec-module-section" id="sec-operations" style="--sec-color: var(--color-ops);">
        <div class="exec-sec-header">
          <div class="exec-sec-title-group">
            <div class="exec-sec-icon-box">&#9673;</div>
            <div>
              <h2>Operations &amp; After-Sales SLA Cockpit</h2>
              <p>Continuous SLA monitoring, recurring maintenance contracts, customer CSAT ratings, and contract retention.</p>
            </div>
          </div>
          <button class="btn-open-workspace" onclick="openModule('operations')">
            <span>Open Operations Workspace</span>
            <span>&rarr;</span>
          </button>
        </div>

        <div class="exec-sec-kpis">
          <div class="sec-kpi-item">
            <div class="sec-kpi-lbl">SLA Compliance Rate</div>
            <div class="sec-kpi-val">98.4%</div>
            <div class="sec-kpi-sub">Target: 98.0% Sovereign Uptime</div>
          </div>
          <div class="sec-kpi-item">
            <div class="sec-kpi-lbl">Average Customer CSAT</div>
            <div class="sec-kpi-val">4.8 / 5.0</div>
            <div class="sec-kpi-sub">34 Active Maintenance Accounts</div>
          </div>
          <div class="sec-kpi-item">
            <div class="sec-kpi-lbl">Recurring ARR Portfolio</div>
            <div class="sec-kpi-val">EGP 9.6M</div>
            <div class="sec-kpi-sub">Annualized Maintenance Revenue</div>
          </div>
          <div class="sec-kpi-item">
            <div class="sec-kpi-lbl">Contract Retention Rate</div>
            <div class="sec-kpi-val">96.5%</div>
            <div class="sec-kpi-sub">Near-zero enterprise churn</div>
          </div>
        </div>

        <!-- Business Intelligence Summary -->
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 14px;">
          <div style="background: var(--bg-alt); border: 1px solid var(--border-subtle); border-radius: 14px; padding: 16px 20px;">
            <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; color: var(--color-ops); letter-spacing: 0.06em; margin-bottom: 8px;">
              Live Infrastructure SLA Telemetry
            </div>
            <div style="font-size: 12.5px; color: var(--text-main); display: flex; flex-direction: column; gap: 6px;">
              <div style="display: flex; justify-content: space-between;">
                <span>Active Monitored Production Nodes</span>
                <b>34 Enterprise Nodes</b>
              </div>
              <div style="display: flex; justify-content: space-between;">
                <span>Mean Time to Resolution (MTTR)</span>
                <b>1.4 Hours (Tier-1 SLA)</b>
              </div>
              <div style="display: flex; justify-content: space-between;">
                <span>Quarterly Critical Outages (Sev-1)</span>
                <b style="color: #15803d;">0 Incidents</b>
              </div>
            </div>
          </div>

          <div style="background: var(--bg-alt); border: 1px solid var(--border-subtle); border-radius: 14px; padding: 16px 20px;">
            <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; color: var(--color-ops); letter-spacing: 0.06em; margin-bottom: 8px;">
              Upcoming Contract Renewals (60-Day Horizon)
            </div>
            <div style="margin-bottom: 4px;">
              <span style="font-weight: 700; font-size: 13.5px; color: var(--text-main);">4 Accounts &bull; EGP 4.2M ARR Exposure</span>
            </div>
            <p style="font-size: 12px; color: var(--text-muted); line-height: 1.45; margin: 0;">
              All 4 accounts show green health indices with active product utilization exceeding 85%. AI recommends automatic renewal terms with index-linked inflation adjustments.
            </p>
          </div>
        </div>
      </section>

      <!-- SECTION 4: CASHFLOW -->
      <section class="exec-module-section" id="sec-cashflow" style="--sec-color: var(--color-cash);">
        <div class="exec-sec-header">
          <div class="exec-sec-title-group">
            <div class="exec-sec-icon-box">&#8776;</div>
            <div>
              <h2>Cash-Flow Management &amp; Forward Treasury</h2>
              <p>Forward-looking 13-week cash forecasting, collections aging management, payroll buffers, and cash gap mitigation.</p>
            </div>
          </div>
          <button class="btn-open-workspace" onclick="openModule('cashflow')">
            <span>Open Treasury Workspace</span>
            <span>&rarr;</span>
          </button>
        </div>

        <div class="exec-sec-kpis">
          <div class="sec-kpi-item">
            <div class="sec-kpi-lbl">Liquid Treasury Cash</div>
            <div class="sec-kpi-val">EGP 6.2M</div>
            <div class="sec-kpi-sub">Unrestricted bank balances</div>
          </div>
          <div class="sec-kpi-item">
            <div class="sec-kpi-lbl">13-Week Net Cash Delta</div>
            <div class="sec-kpi-val">+EGP 840K</div>
            <div class="sec-kpi-sub">Positive forward accumulation</div>
          </div>
          <div class="sec-kpi-item">
            <div class="sec-kpi-lbl">Outstanding Collections</div>
            <div class="sec-kpi-val">EGP 4.1M</div>
            <div class="sec-kpi-sub">88% On-time payment behavior</div>
          </div>
          <div class="sec-kpi-item">
            <div class="sec-kpi-lbl">Operational Cash Runway</div>
            <div class="sec-kpi-val">8.4 Months</div>
            <div class="sec-kpi-sub">Operating burn covered 2.4x</div>
          </div>
        </div>

        <!-- Business Intelligence Summary -->
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 14px;">
          <div style="background: var(--bg-alt); border: 1px solid var(--border-subtle); border-radius: 14px; padding: 16px 20px;">
            <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; color: var(--color-cash); letter-spacing: 0.06em; margin-bottom: 8px;">
              90-Day Cash In vs Cash Out Projection
            </div>
            <div style="font-size: 12.5px; color: var(--text-main); display: flex; flex-direction: column; gap: 6px;">
              <div style="display: flex; justify-content: space-between;">
                <span>Projected Cash In (Collections &amp; ARR)</span>
                <b>EGP 12.80M</b>
              </div>
              <div style="display: flex; justify-content: space-between;">
                <span>Projected Cash Out (Payroll &amp; CapEx)</span>
                <b>EGP 11.96M</b>
              </div>
              <div style="display: flex; justify-content: space-between;">
                <span>Cash Gap Risk Detection</span>
                <b style="color: #15803d;">Zero Gap Detected &bull; Buffer Intact</b>
              </div>
            </div>
          </div>

          <div style="background: var(--bg-alt); border: 1px solid var(--border-subtle); border-radius: 14px; padding: 16px 20px;">
            <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; color: var(--color-cash); letter-spacing: 0.06em; margin-bottom: 8px;">
              Accounts Receivable Aging Status
            </div>
            <div style="margin-bottom: 4px;">
              <span style="font-weight: 700; font-size: 13.5px; color: var(--text-main);">Current &lt; 30 Days: EGP 3.4M (83% of total)</span>
            </div>
            <p style="font-size: 12px; color: var(--text-muted); line-height: 1.45; margin: 0;">
              Only 2 enterprise invoices exceed 45 days (EGP 700K). Structured collection reminders dispatched with confirmed payment commitments prior to month-end.
            </p>
          </div>
        </div>
      </section>

      <!-- SECTION 5: INVESTMENT -->
      <section class="exec-module-section" id="sec-investment" style="--sec-color: var(--color-invest);">
        <div class="exec-sec-header">
          <div class="exec-sec-title-group">
            <div class="exec-sec-icon-box">&#8599;</div>
            <div>
              <h2>Investment Planning &amp; Scenario Simulation</h2>
              <p>CapEx allocations, 10% annual profit policy, scenario modeling (hiring/R&amp;D/expansion), and portfolio IRR return trajectories.</p>
            </div>
          </div>
          <button class="btn-open-workspace" onclick="openModule('investment')">
            <span>Open Investment Workspace</span>
            <span>&rarr;</span>
          </button>
        </div>

        <div class="exec-sec-kpis">
          <div class="sec-kpi-item">
            <div class="sec-kpi-lbl">Total Deployed CapEx</div>
            <div class="sec-kpi-val">EGP 12.5M</div>
            <div class="sec-kpi-sub">7 Active Strategic Initiatives</div>
          </div>
          <div class="sec-kpi-item">
            <div class="sec-kpi-lbl">Weighted Portfolio IRR</div>
            <div class="sec-kpi-val">24.6%</div>
            <div class="sec-kpi-sub">&uarr; +3.2% vs Hurdle Rate</div>
          </div>
          <div class="sec-kpi-item">
            <div class="sec-kpi-lbl">Annual Realized Yield</div>
            <div class="sec-kpi-val">EGP 2.85M</div>
            <div class="sec-kpi-sub">Self-sustaining cash returns</div>
          </div>
          <div class="sec-kpi-item">
            <div class="sec-kpi-lbl">Capital Payback Horizon</div>
            <div class="sec-kpi-val">2.8 Years</div>
            <div class="sec-kpi-sub">10% Profit Policy Met</div>
          </div>
        </div>

        <!-- Business Intelligence Summary -->
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 14px;">
          <div style="background: var(--bg-alt); border: 1px solid var(--border-subtle); border-radius: 14px; padding: 16px 20px;">
            <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; color: var(--color-invest); letter-spacing: 0.06em; margin-bottom: 8px;">
              Active CapEx Portfolio Initiatives
            </div>
            <div style="font-size: 12.5px; color: var(--text-main); display: flex; flex-direction: column; gap: 6px;">
              <div style="display: flex; justify-content: space-between;">
                <span>Autonomous AI Delivery Lab</span>
                <b>EGP 5.5M Deployed &bull; 32.0% IRR</b>
              </div>
              <div style="display: flex; justify-content: space-between;">
                <span>Sovereign Regional Cloud Node</span>
                <b>EGP 4.8M Deployed &bull; 21.5% IRR</b>
              </div>
              <div style="display: flex; justify-content: space-between;">
                <span>Strategic Cybersecurity SOC Tech</span>
                <b>EGP 2.2M Deployed &bull; 19.8% IRR</b>
              </div>
            </div>
          </div>

          <div style="background: var(--bg-alt); border: 1px solid var(--border-subtle); border-radius: 14px; padding: 16px 20px;">
            <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; color: var(--color-invest); letter-spacing: 0.06em; margin-bottom: 8px;">
              Scenario Simulation &amp; Reserve Policy
            </div>
            <div style="margin-bottom: 4px;">
              <span style="font-weight: 700; font-size: 13.5px; color: var(--text-main);">10% Annual Profit Policy Verified</span>
            </div>
            <p style="font-size: 12px; color: var(--text-muted); line-height: 1.45; margin: 0;">
              Forward simulation of Q1 2027 regional engineering expansion projects 18.2% operating leverage while maintaining minimum EGP 5.0M liquid cash buffer.
            </p>
          </div>
        </div>
      </section>

    </div>

    `;

const updatedHtml = html.substring(0, execStart) + newPageExecutive + html.substring(execEnd);
fs.writeFileSync('index.html', updatedHtml, 'utf8');
console.log('pageExecutive successfully upgraded!');
