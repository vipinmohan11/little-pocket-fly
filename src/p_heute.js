/* Startseite mit einer Aufgabe für den jeweiligen Reiseabschnitt. */
function heutePlan(date) {
 const untilDeparture = daysBetween(date, S.trip.depart);
 const slot = tripDayOf(date);
 const itinerary = slot >= 0 ? CT(slot) : null;
 if (untilDeparture > 0) {
  const packed = packStats('alle');
  const checklist = packed.d < packed.n;
  return {
   title: 'Bald geht’s los!',
   detail: untilDeparture === 1 ? 'Morgen fliegt ihr los.' : `Noch ${untilDeparture} Tage bis zum Abflug.`,
   href: checklist ? '/vor/liste' : '/vor/brief',
   action: checklist ? 'Weiterpacken' : 'Briefing öffnen',
   note: checklist ? `${packed.d} von ${packed.n} Sachen gepackt` : 'Die Packliste ist fertig.',
   illustration: 'reise'
  };
 }
 if (slot < 0 || (itinerary.id === 'm8' && S.trip.id === SPAIN_TRIP.id)) {
  return {
   title: 'Willkommen zu Hause!',
   detail: 'Welcher Moment hat dir am besten gefallen?',
   href: '/tag/buch', action: 'Reisebuch öffnen',
   illustration: valenciaPicks().some(Boolean) ? 'valencia' : 'reise'
  };
 }
 const activeStops = dayStops(slot);
 const colorsToday = new Set(activeStops.map(stop => stop.id));
 if (S.trip.id === SPAIN_TRIP.id && VALENCIA_PROMPTS.some(prompt => colorsToday.has(prompt.id))) {
  const picks = valenciaPicks();
  const count = picks.filter(Boolean).length;
  const finished = !!S.colors.valencia.cardDate || count === picks.length;
  const next = VALENCIA_PROMPTS.find((prompt, index) => colorsToday.has(prompt.id) && !picks[index]);
  if (finished || next) return {
   title: 'Welche Farben hat Valencia?',
   detail: 'Schau dich um und male mit deinen Fundstücken eine Postkarte.',
   href: finished ? '/farben/karte' : next.id === VALENCIA_PROMPTS[0].id ? '/farben' : '/farben/'+next.id,
   action: finished ? 'Postkarte ansehen' : count ? 'Weitersuchen' : 'Erste Farbe suchen',
   note: finished ? `${count} von ${picks.length} Farben gesammelt` : `Als Nächstes · ${pname(next.id)}`,
   illustration: 'valencia'
  };
 }
 const stop = activeStops.find(place => !S.stadt.done[place.id] && !S.mu.met[place.id]);
 return {
  title: itinerary.title,
  detail: stop ? `Als Nächstes geht’s zu „${pname(stop.id)}“.` : 'Schau nach, was heute auf dem Plan steht.',
  href: '/stadt', action: 'Heutige Route ansehen',
  illustration: 'reise'
 };
}
function heuteIllustration(plan, buddy) {
 if (plan.illustration === 'valencia') {
  return valenciaArt(valenciaPicks(), S.colors.valencia.cardDate);
 }
 if (S.theme.c === 'weihnacht') return skylineW(isSil());
 if (S.theme.c === 'halloween') return skylineH();
 const pet = creP(buddy, S.mu.pets[buddy] ? petStage(buddy) : 1)
  .replace(/^<svg[^>]*>|<\/svg>$/g, '');
 return `<svg viewBox="0 0 600 355" aria-hidden="true">
  <rect width="600" height="355" fill="#bce6e9"/>
  <circle cx="448" cy="111" r="52" fill="#ffdb6c"/>
  <path d="M0 168h182c-8-12-29-15-47-10-10-22-35-23-54-9-13-5-27 1-30 6-16-5-36 0-51 9Z" fill="#fff9e6"/>
  <path d="M0 255q96-110 172-82 57 23 119 55 124-50 309 25v102H0Z" fill="#458181"/>
  <path d="M0 277q124-27 235-9t365-8v95H0Z" fill="#148a8d"/>
  <path d="M0 306q149-33 334 7t266-8v50H0Z" fill="#ffce88"/>
  <path d="M36 286h100m164 10h111m27-16h69m-441 24h48" stroke="#f6f7d8" stroke-width="4" stroke-linecap="round"/>
  <ellipse cx="288" cy="322" rx="82" ry="15" fill="#8b5832" opacity=".22"/>
  <svg x="183" y="92" width="228" height="228" viewBox="6 8 90 90">${pet}</svg>
  <g transform="translate(89 72) rotate(-13)" stroke="#123b48" stroke-width="3" stroke-linejoin="round">
   <path d="M0 21 86 0 51 24 55 43 34 31Z" fill="#fffbee"/>
   <path d="M34 31 86 0 51 24" fill="#d2eddf"/>
  </g>
 </svg>`;
}
function heuteShortcut(url, label, icon) {
 return `<a href="#${url}">${fieldIcon(icon)}<span>${label}</span>${fieldIcon(FARBE_ICONS.chevron)}</a>`;
}
ROUTES.home = function() {
 const date = today();
 const slot = tripDayOf(date);
 const plan = heutePlan(date);
 const name = kidName();
 const tripDay = slot >= 0 ? `Tag ${slot + 1} von ${tripDates().length} · ${fieldDate(date)}` : fieldDate(date);
 const buddy = [S.mu.buddy, muOwned()[0]?.id, 'nordi'].find(id => SPEC_BY[id]);
 const festiveMessage = S.theme.c === 'weihnacht' ? festive() : '';
 return `<main class="field-page heute-page">
  <header class="field-header"><strong>Heute</strong><span>${tripDay}</span></header>
  <div class="field-layout">
   <div class="field-print heute-print${plan.illustration === 'valencia' ? ' heute-valencia' : ''}">${heuteIllustration(plan, buddy)}</div>
   <section class="field-panel">
    <div class="field-meta">${fieldIcon(IC.suitcase)} ${esc(S.trip.name)}</div>
    <h1>${plan.title}</h1>
    <p>${name ? `Hallo, ${esc(name)}! ` : ''}${plan.detail}</p>
    ${plan.note ? `<p class="heute-note">${plan.note}</p>` : ''}
    ${fieldLink(plan.href, plan.action, FARBE_ICONS.next)}
    ${festiveMessage ? `<p class="heute-festive">${esc(festiveMessage)}</p>` : ''}
    <nav class="heute-links" aria-label="Deine Reise">
     ${heuteShortcut('/stadt', 'Karte & Tagesplan', IC.map)}
     ${heuteShortcut('/suchen', 'Freunde suchen', IC.compass)}
     ${heuteShortcut('/tag/buch', 'Reisebuch', IC.book)}
    </nav>
   </section>
  </div>
 </main>`;
};
