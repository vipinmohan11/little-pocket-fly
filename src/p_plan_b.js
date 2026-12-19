/* Offline route editing. Only the itinerary and its skip flags are changed here. */
const INDOOR_STOPS = {
 m_seu: 'Kathedrale von innen',
 m_almud: 'Palast von innen',
 m_olivar: 'Überdachte Markthalle',
 m_baluard: 'Kunstausstellung',
 m_mercat: 'Überdachte Markthalle',
 m_llotja: 'Historische Seidenbörse',
 m_cath: 'Kathedrale von innen',
 m_hemis: 'Planetarium und Kino',
 m_ciencias: 'Ausstellung zum Anfassen',
 m_ocean: 'Aquarien und Unterwassertunnel',
 m_nicolau: 'Kathedrale von innen',
 m_mercatal: 'Überdachte Markthalle',
 m_marq: 'Archäologische Ausstellung',
 m_rathaus_h: 'Rathaus von innen'
};
const PLAN_B_ICONS = {
 change: 'M4 7h13m-4-4 4 4-4 4M20 17H7m4-4-4 4 4 4',
 indoors: 'M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6',
 skip: 'M5 12h14',
 restore: 'M4 11a8 8 0 1 1 2 6M4 5v6h6'
};

function planBDialog(title, subtitle, content, back='', backId='') {
 let dialog = $('.plan-b-dialog');
 const isNew = !dialog;
 if (isNew) {
  dialog = document.createElement('dialog');
  dialog.className = 'plan-b-dialog';
  dialog.setAttribute('aria-labelledby', 'plan-b-title');
  dialog.addEventListener('close', () => dialog.remove(), {once:true});
  document.body.append(dialog);
  CLEAN.push(() => {
   if (dialog.open) dialog.close();
   dialog.remove();
  });
 }
 dialog.innerHTML = `
  <header class="plan-b-heading">
   <div><p>${esc(subtitle)}</p><h2 id="plan-b-title" tabindex="-1">${esc(title)}</h2></div>
   <form method="dialog"><button class="plan-b-close" aria-label="Schließen">×</button></form>
  </header>
  ${content}
  ${back ? `<button class="plan-b-back" data-act="${back}" data-a="${esc(backId)}">${fieldIcon(FARBE_ICONS.back)} Zurück</button>` : ''}`;
 if (isNew) dialog.showModal();
 $('#plan-b-title', dialog).focus();
}
function planBChoice(action, value, label, detail, icon=IC.map) {
 return `<button type="button" class="plan-b-choice" data-act="${action}" data-a="${esc(value)}">
  <span class="plan-b-choice-icon">${fieldIcon(icon)}</span>
  <span><b>${esc(label)}</b>${detail ? `<small>${esc(detail)}</small>` : ''}</span>
  ${fieldIcon(FARBE_ICONS.chevron)}
 </button>`;
}
function planBList(items) {
 return `<div class="plan-b-list">${items.join('')}</div>`;
}
function planBStop(id) {
 return CT(stadtDay()).stops.find(stop => stop.id === id);
}
function planBSlotsWith(id, except) {
 return CITY.map((_, slot) => slot).filter(slot => slot !== except && CT(slot).stops.some(stop => stop.id === id));
}
function planBIndoorCandidates(stop, slot) {
 const scheduled = new Set(CT(slot).stops.map(place => place.id));
 return Object.keys(INDOOR_STOPS)
  .map(id => STOPID[id])
  .filter(place => PCITY[place.n] === PCITY[stop.n] && !scheduled.has(place.id))
  .sort((a, b) => kmd(stop, a) - kmd(stop, b));
}

ACT.planB = function() {
 const slot = stadtDay();
 const day = CT(slot);
 const active = stopsAct(day).map(stop => planBChoice(
  'planBOptions', stop.id, pname(stop.id),
  S.stadt.done[stop.id] || S.mu.met[stop.id] ? 'Schon besucht' : stop.t || KIND[stop.k]
 ));
 const skipped = day.stops.filter(stop => S.stadt.skip[stop.id]).map(stop => planBChoice(
  'planBToggle', stop.id, pname(stop.id), 'Wieder aufnehmen', PLAN_B_ICONS.restore
 ));
 planBDialog('Heute anders', `Tag ${slot+1} · ${day.city}`,
  active.length ? '<p>Welchen Stopp möchtest du ändern?</p>' + planBList(active) : '<p>Für diesen Tag sind keine Stopps mehr eingeplant.</p>');
 if (skipped.length) {
  const section = document.createElement('section');
  section.className = 'plan-b-skipped';
  section.innerHTML = '<h3>Ausgelassen</h3>' + planBList(skipped);
  $('.plan-b-dialog').append(section);
 }
};
ACT.planBOptions = function(id) {
 const stop = planBStop(id);
 if (!stop || S.stadt.skip[id]) return ACT.planB();
 planBDialog(pname(id), 'Stopp ändern', planBList([
  planBChoice('planBIndoor', id, 'Drinnen weitermachen', 'Einen Ersatz in der Nähe wählen', PLAN_B_ICONS.indoors),
  planBChoice('planBMove', id, 'Auf einen anderen Tag legen', 'Am Ende des anderen Tages einplanen', IC.flag),
  planBChoice('planBToggle', id, 'Stopp auslassen', 'Du kannst ihn später wieder aufnehmen', PLAN_B_ICONS.skip)
 ]), 'planB');
};
ACT.planBIndoor = function(id) {
 const slot = stadtDay();
 const stop = planBStop(id);
 if (!stop || S.stadt.skip[id]) return ACT.planB();
 const options = planBIndoorCandidates(stop, slot).map(place => {
  const days = planBSlotsWith(place.id, slot).map(index => index+1);
  const from = days.length ? ` · Von Tag ${days.join(', ')} hierher` : '';
  return planBChoice('planBSwapGo', `${id}|${place.id}`, pname(place.id), INDOOR_STOPS[place.id] + from, PLAN_B_ICONS.indoors);
 });
 const body = options.length ?
  '<p>Der gewählte Ort ersetzt diesen Stopp. Prüft vorher, ob der Ort geöffnet ist.</p>' + planBList(options) :
  '<p>Für diesen Ort sind keine weiteren Stopps drinnen hinterlegt. Du kannst den Stopp verschieben oder auslassen.</p>';
 planBDialog('Ersatz für drinnen wählen', pname(id), body, 'planBOptions', id);
};
ACT.planBMove = function(id) {
 const slot = stadtDay();
 if (!planBStop(id) || S.stadt.skip[id]) return ACT.planB();
 const dates = tripDates();
 const options = CITY.map((_, index) => {
  if (index === slot) return '';
  const day = CT(index);
  const date = dates[index] ? fieldDate(dates[index]) + ' · ' : '';
  const already = day.stops.some(stop => stop.id === id) ? ' · Schon eingeplant' : '';
  return planBChoice('planBMoveGo', `${id}|${index}`, `Tag ${index+1} · ${day.city}`, date + day.title + already, IC.flag);
 });
 planBDialog('Wohin verschieben?', pname(id), planBList(options), 'planBOptions', id);
};

function planBFinish(message) {
 $('.plan-b-dialog')?.close();
 MTAB = 'route';
 MSEL = null;
 save();
 geoCalc();
 rerender();
 $('[data-act="planB"]')?.focus({preventScroll:true});
 toast(message);
}
ACT.planBToggle = function(id) {
 if (!planBStop(id)) return ACT.planB();
 const wasSkipped = !!S.stadt.skip[id];
 if (wasSkipped) delete S.stadt.skip[id];
 else S.stadt.skip[id] = 1;
 planBFinish(pname(id) + (wasSkipped ? ' ist wieder eingeplant.' : ' wird ausgelassen.'));
};
ACT.planBMoveGo = function(value) {
 const [id, target] = value.split('|');
 const slot = stadtDay();
 const index = Number(target);
 if (!planBStop(id) || S.stadt.skip[id] || !Number.isInteger(index) || !CITY[index] || index === slot) return ACT.planB();
 const from = CT(slot);
 const to = CT(index);
 S.stadt.routes = {
  ...S.stadt.routes,
  [from.id]: from.stops.map(stop => stop.id).filter(stopId => stopId !== id),
  [to.id]: Array.from(new Set([...to.stops.map(stop => stop.id), id]))
 };
 planBFinish(`${pname(id)} steht jetzt an Tag ${index+1}.`);
};
ACT.planBSwapGo = function(value) {
 const [id, replacement] = value.split('|');
 const slot = stadtDay();
 const stop = planBStop(id);
 if (!stop || S.stadt.skip[id] || !planBIndoorCandidates(stop, slot).some(place => place.id === replacement)) return ACT.planB();
 const day = CT(slot);
 const routes = {...S.stadt.routes};
 planBSlotsWith(replacement, slot).forEach(index => {
  const other = CT(index);
  routes[other.id] = other.stops.map(place => place.id).filter(placeId => placeId !== replacement);
 });
 routes[day.id] = day.stops.flatMap(place => place.id === id ? [replacement, id] : [place.id]);
 S.stadt.routes = routes;
 S.stadt.skip[id] = 1;
 delete S.stadt.skip[replacement];
 planBFinish(pname(replacement) + ' steht jetzt im Tagesplan.');
};
