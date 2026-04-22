const fs = require('fs');

const src = fs.readFileSync('C:/Users/Yotam Gutman/Desktop/Claude-Yotam/zeroport-marketing-agents/drafts/zeroport-cyber-calendar.html', 'utf8');

// Extract EVENTS array
const eventsMatch = src.match(/const EVENTS = (\[[\s\S]*?\]);[\r\n]/);
const incidentsMatch = src.match(/const INCIDENTS = (\[[\s\S]*?\]);[\r\n]/);

if (!eventsMatch) { console.error('EVENTS not found'); process.exit(1); }
if (!incidentsMatch) { console.error('INCIDENTS not found'); process.exit(1); }

const events = JSON.parse(eventsMatch[1]);
const incidents = JSON.parse(incidentsMatch[1]);

fs.writeFileSync('C:/Users/Yotam Gutman/Desktop/Claude-Yotam/zeroport-cyber-calendar/data/events.json', JSON.stringify(events, null, 2), 'utf8');
fs.writeFileSync('C:/Users/Yotam Gutman/Desktop/Claude-Yotam/zeroport-cyber-calendar/data/incidents.json', JSON.stringify(incidents, null, 2), 'utf8');

console.log(`Extracted ${events.length} events and ${incidents.length} incidents`);
