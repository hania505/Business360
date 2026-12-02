const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

html = html.replace(/&plus;\s*Create New Lead/g, '&plus; New Opportunity');
html = html.replace('<h3 style="margin-top: 2px;">Create New Sales Lead</h3>', '<h3 style="margin-top: 2px;">Capture New Sales Opportunity</h3>');
html = html.replace('Growth AI successfully created new Lead for ', 'Expansion opportunity captured for ');
html = html.replace('and moved it to Stage 1 (Lead Qualification) in the active pipeline!', 'and transitioned to Stage 1 (Lead Qualification) in the active pipeline!');

fs.writeFileSync('index.html', html, 'utf8');
fs.writeFileSync('Business360_Six_Sections_Mockup.html', html, 'utf8');
console.log('Synchronized enterprise wording updates.');
