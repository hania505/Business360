const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

const oldShowOverview = `function showOverviewView() {
      document.getElementById('dealdeckOverviewContainer').style.display = 'block';
      const subContainer = document.getElementById('dealdeckSubViewContainer');
      subContainer.style.display = 'none';
      subContainer.innerHTML = '';
      const mod = MODULES[activeModuleKey];
      document.getElementById('modReportTitle').textContent = mod.reportTitle;
    }`;

const newShowOverview = `function showOverviewView() {
      document.getElementById('dealdeckOverviewContainer').style.display = 'block';
      const subContainer = document.getElementById('dealdeckSubViewContainer');
      subContainer.style.display = 'none';
      subContainer.innerHTML = '';
      const mod = MODULES[activeModuleKey];
      document.getElementById('modReportTitle').textContent = mod.reportTitle;

      const salesDash = document.getElementById('salesModuleDashboard');
      const genericDash = document.getElementById('genericModuleDashboard');
      if (activeModuleKey === 'sales') {
        if (salesDash) salesDash.style.display = 'block';
        if (genericDash) genericDash.style.display = 'none';
      } else {
        if (salesDash) salesDash.style.display = 'none';
        if (genericDash) genericDash.style.display = 'block';
      }
    }`;

if (html.includes(oldShowOverview)) {
  html = html.replace(oldShowOverview, newShowOverview);
  fs.writeFileSync('index.html', html, 'utf8');
  console.log('showOverviewView updated successfully!');
} else {
  console.error('oldShowOverview not matched directly!');
  process.exit(1);
}
