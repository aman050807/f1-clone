// Render standings and calendar, and run the finale countdown.

const TEAM_COLORS = {
  'Mercedes': '#00a19b',
  'Red Bull': '#3671c6',
  'Ferrari': '#e8002d',
  'McLaren': '#ff8000',
  'RB F1 Team': '#6692ff',
  'Alpine F1 Team': '#0093cc',
  'Haas F1 Team': '#b6babd',
  'Audi': '#f50537',
  'Williams': '#64c4ff',
  'Aston Martin': '#229971'
};

function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}

function renderDrivers() {
  const body = document.querySelector('#driver-table tbody');
  DRIVERS.forEach(d => {
    const tr = document.createElement('tr');
    if (d.pos === 1) tr.className = 'champ';
    const pos = el('td', 'pos', d.pos);
    const name = el('td', 'name');
    const code = el('span', 'tcode', d.code);
    name.append(code, document.createTextNode(d.name));
    if (d.pos === 1) name.append(el('span', 'badge-champ', 'Champion'));
    const team = el('td', 'team', d.team);
    const wins = el('td', 'wins', d.wins);
    const pts = el('td', 'pts', d.pts);
    tr.append(pos, name, team, wins, pts);
    body.append(tr);
  });
}

function renderTeams() {
  const body = document.querySelector('#team-table tbody');
  TEAMS.forEach(t => {
    const tr = document.createElement('tr');
    if (t.pos === 1) tr.className = 'champ';
    const pos = el('td', 'pos', t.pos);
    const name = el('td', 'name');
    const bar = el('span', 'bar');
    bar.style.background = TEAM_COLORS[t.name] || '#888';
    name.append(bar, document.createTextNode(t.name));
    if (t.pos === 1) name.append(el('span', 'badge-champ', 'Champions'));
    const wins = el('td', 'wins', t.wins);
    const pts = el('td', 'pts', t.pts);
    tr.append(pos, name, wins, pts);
    body.append(tr);
  });
}

function renderRaces() {
  const holder = document.getElementById('races');
  const today = new Date().toISOString().slice(0, 10);
  const nextRound = RACES.find(r => r.date >= today);
  RACES.forEach(r => {
    const done = r.date <= today;
    const next = nextRound && r.round === nextRound.round;
    const card = el('div', 'race' + (done ? ' done' : '') + (next ? ' next' : ''));
    card.append(
      el('span', 'rd', 'Round ' + r.round + ' · ' + fmtDate(r.date)),
      el('h4', null, r.name),
      el('p', null, r.place),
      el('span', 'flag', next ? 'Next race' : done ? 'Completed' : 'Upcoming')
    );
    holder.append(card);
  });
}

function fmtDate(iso) {
  const d = new Date(iso + 'T00:00:00Z');
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });
}

renderDrivers();
renderTeams();
renderRaces();
