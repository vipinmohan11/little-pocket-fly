/* Farbensuche: freie Beobachtungen, ein gespeicherter Farbton pro Ort. */
const VALENCIA_PROMPTS = [
 {
  id: 'm_hemis', subject: 'Himmel', icon: IC.sun, badge: '#ffdf8a', fallback: '#91d5e8',
  question: 'Welche Farbe hat der Himmel?',
  hint: 'Schau über das große weiße Auge. Was siehst du zwischen den Wolken?',
  palette: [['Hellblau','#80cde9'], ['Aprikose','#ffab82'], ['Flieder','#b5a6eb'], ['Silbergrau','#b6c8ce']]
 },
 {
  id: 'm_ocean', subject: 'Wasser', icon: 'M2 6q2.5 3 5 0t5 0 5 0 5 0M2 12q2.5 3 5 0t5 0 5 0 5 0M2 18q2.5 3 5 0t5 0 5 0 5 0',
  badge: '#93dded', fallback: '#21bdc2', question: 'Wie sieht das Wasser aus?',
  hint: 'Schau durch das Glas im Aquarium. Welche Farbe hat das Wasser hinter den Fischen?',
  palette: [['Türkis','#13b6bd'], ['Tiefblau','#3072ce',true], ['Mintgrün','#64cfb0'], ['Petrol','#087785',true]]
 },
 {
  id: 'm_turia', subject: 'Blätter', icon: 'M5 18C-2 6 14 7 20 3c1 10-1 19-13 16M3 22l11-11',
  badge: '#b6de8e', fallback: '#338953', question: 'Welche Farbe haben die Blätter?',
  hint: 'Such dir einen Baum aus. Welche Farbe haben seine Blätter heute?',
  palette: [['Grasgrün','#369658',true], ['Goldgelb','#eda927'], ['Olivgrün','#91a432'], ['Rostrot','#cf5433',true]]
 }
].map(prompt => ({
 ...prompt,
 choices: prompt.palette.map(([name, hex, lightInk]) => ({name, hex, ink:lightInk ? '#fff' : '#123b48'}))
}));
const FARBE_ICONS = {
 palette: 'M12 22a10 10 0 1 1 10-10c0 6-7 2-8 5-1 2 3 5-2 5ZM7 10h.2M11 6h.2m5 2h.2M7 15h.2',
 download: 'M12 2v13m-5-5 5 5 5-5M4 16v5h16v-5',
 back: 'M21 12H3m7-7-7 7 7 7',
 next: 'M3 12h18m-7-7 7 7-7 7',
 chevron: 'M9 5l7 7-7 7'
};
function fieldIcon(path) {
 return ICON(path, 'currentColor', 2.2).replace('<svg', '<svg aria-hidden="true" focusable="false"');
}
function fieldLink(url, label, icon, variant='primary') {
 const graphic = icon ? fieldIcon(icon) : '';
 const content = variant === 'back' ? graphic + label : label + graphic;
 return `<a class="field-${variant}" href="#${url}">${content}</a>`;
}
function valenciaPicks(draft) {
 return VALENCIA_PROMPTS.map(prompt => {
  const name = draft?.id === prompt.id ? draft.name : S.colors.valencia.picks[prompt.id];
  return prompt.choices.find(choice => choice.name === name);
 });
}
function valenciaDay() {
 return tripDates().findIndex((_, i) => CT(i).id === 'm4');
}
function fieldDate(date) {
 return new Intl.DateTimeFormat('de-DE', {day:'numeric', month:'short'}).format(new Date(date + 'T12:00:00'));
}
function valenciaDots(picks, active) {
 return `<span class="farben-dots" aria-hidden="true">${picks.map((choice, index) =>
  `<i class="${choice ? 'filled ' : ''}${active === index ? 'current' : ''}"${choice ? ` style="--swatch:${choice.hex}"` : ''}></i>`
 ).join('')}</span>`;
}
function valenciaProgress(picks, active) {
 const count = picks.filter(Boolean).length;
 return `<span class="farben-progress" aria-label="${count} von ${picks.length} Farben gefunden">${count} von ${picks.length} ${valenciaDots(picks, active)}</span>`;
}
function valenciaSwatch(choice, selected=false) {
 return `<i class="farben-swatch" aria-hidden="true" style="--swatch:${choice.hex};--swatch-ink:${choice.ink}">${selected ? fieldIcon(IC.check) : ''}</i>`;
}

let farbenDraft = null;
let farbenExporting = false;
function valenciaDraft(options, selected) {
 if (farbenDraft?.id === options.id) return options.choices.find(choice => choice.name === farbenDraft.name);
 return selected;
}
function valenciaList(picks) {
 const count = picks.filter(Boolean).length;
 const first = VALENCIA_PROMPTS.find((_, i) => !picks[i]);
 return `<div class="field-line"><span>${fieldIcon(FARBE_ICONS.palette)} Farbensuche</span>${valenciaProgress(picks)}</div>
  <h1 tabindex="-1">Welche Farben hat Valencia?</h1>
  <p>Finde an drei Orten Farben für deine eigene Postkarte.</p>
  <ul class="farben-stops">${VALENCIA_PROMPTS.map((prompt, index) => {
   const choice = picks[index];
   return `<li><a href="#/farben/${prompt.id}">
    <span class="farben-coin" style="--swatch:${choice?.hex || prompt.badge};--swatch-ink:${choice?.ink || '#123b48'}">${fieldIcon(choice ? IC.check : prompt.icon)}</span>
    <span><b>${esc(pname(prompt.id))}</b><small>${prompt.subject} · ${choice?.name || 'Farbe suchen'}</small></span>
    ${fieldIcon(FARBE_ICONS.chevron)}
   </a></li>`;
  }).join('')}</ul>
  ${first ? fieldLink('/farben/' + first.id, count ? 'Weitersuchen' : 'Erste Farbe suchen', FARBE_ICONS.next)
   : fieldLink('/farben/karte', 'Postkarte ansehen', FARBE_ICONS.next)}
  ${count && first ? fieldLink('/farben/karte', S.colors.valencia.cardDate ? 'Postkarte ansehen' : 'Postkarte schon fertig machen', null, 'text-link') : ''}`;
}
function valenciaQuestion(prompt, picks) {
 const index = VALENCIA_PROMPTS.indexOf(prompt);
 const selected = valenciaDraft(prompt, picks[index]);
 return `<div class="field-line"><a class="field-back" href="#/farben">${fieldIcon(FARBE_ICONS.back)} Alle Orte</a>${valenciaProgress(picks, index)}</div>
  <div class="field-meta">${fieldIcon(IC.map)} ${esc(pname(prompt.id))}</div>
  <h1 tabindex="-1">${prompt.question}</h1>
  <p>${prompt.hint}</p>
  <div class="farben-options" role="group" aria-label="Farbe wählen">${prompt.choices.map((choice, option) =>
   `<button type="button" class="farben-option" aria-pressed="${selected === choice}" data-act="farbenPick" data-a="${option}">
      ${valenciaSwatch(choice, selected === choice)}<span>${choice.name}</span>
    </button>`).join('')}</div>
  <button type="button" class="field-primary" id="farben-keep" data-act="farbenKeep"${selected ? '' : ' disabled'}>Farbe übernehmen ${fieldIcon(IC.check)}</button>
  ${fieldLink('/farben', 'Später suchen', null, 'text-link')}`;
}
function valenciaCard(picks, cardDate) {
 const picked = picks.filter(Boolean);
 return `<div class="field-meta">${fieldIcon(IC.check)} Deine Postkarte</div>
  <h1 tabindex="-1">So hast du Valencia gesehen!</h1>
  <p>Planschi hat deine Karte abgestempelt. Wem möchtest du sie zeigen?</p>
  <div class="farben-summary">
   <span class="farben-swatches" aria-hidden="true">${picked.map(choice => valenciaSwatch(choice)).join('')}</span>
   <span>${picked.length === 1 ? 'Meine Farbe' : 'Meine Farben'} vom ${fieldDate(cardDate)}</span>
  </div>
  <button type="button" class="field-primary" data-act="farbenExport">Postkarte speichern ${fieldIcon(FARBE_ICONS.download)}</button>
  <p class="farben-status" role="status"></p>
  ${fieldLink('/farben', 'Farben ändern', null, 'text-link')}`;
}
ROUTES.farben = function([page]) {
 const picks = valenciaPicks();
 const prompt = VALENCIA_PROMPTS.find(item => item.id === page);
 const card = page === 'karte' && picks.some(Boolean);
 const stamp = card ? S.colors.valencia.cardDate || today() : null;
 const day = valenciaDay();
 const date = tripDates()[day];
 const panel = card ? valenciaCard(picks, stamp) : prompt ? valenciaQuestion(prompt, picks) : valenciaList(picks);
 return `<main class="field-page farben-page">
  <header class="field-header">
   ${fieldLink('/', 'Heute', FARBE_ICONS.back, 'back')}
   <span>${S.trip.id === SPAIN_TRIP.id && date ? `Tag ${day + 1} von ${tripDates().length} · ${fieldDate(date)}` : 'Valencia'}</span>
  </header>
  <div class="field-layout">
   <div class="field-print"><div id="farben-art">${valenciaArt(prompt ? valenciaPicks(farbenDraft) : picks, stamp)}</div></div>
   <section class="field-panel">${panel}</section>
  </div>
 </main>`;
};
ROUTES['post:farben'] = function([page], navigation) {
 if (!navigation) return;
 document.querySelector('.farben-page h1')?.focus({preventScroll:true});
 if (page === 'karte' && !S.colors.valencia.cardDate && valenciaPicks().some(Boolean)) {
  S.colors.valencia.cardDate = today();
  save();
 }
};
window.addEventListener('hashchange', function() { farbenDraft = null; });
function currentValenciaPrompt() {
 return VALENCIA_PROMPTS.find(prompt => prompt.id === parseHash().args[0]);
}
ACT.farbenPick = function(index) {
 const prompt = currentValenciaPrompt();
 const choice = prompt?.choices[index];
 if (!choice) return;
 farbenDraft = {id:prompt.id, name:choice.name};
 $('#farben-art').innerHTML = valenciaArt(valenciaPicks(farbenDraft));
 $$('.farben-option').forEach((button, i) => {
  const selected = choice === prompt.choices[i];
  button.setAttribute('aria-pressed', selected);
  button.firstElementChild.outerHTML = valenciaSwatch(prompt.choices[i], selected);
 });
 $('#farben-keep').disabled = false;
};
ACT.farbenKeep = function() {
 const prompt = currentValenciaPrompt();
 if (!prompt) return;
 const choice = valenciaDraft(prompt, valenciaPicks()[VALENCIA_PROMPTS.indexOf(prompt)]);
 if (!choice) return;
 S.colors.valencia.picks[prompt.id] = choice.name;
 farbenDraft = null;
 save();
 location.hash = valenciaPicks().every(Boolean) ? '#/farben/karte' : '#/farben';
};

function postcardFont(family, weight, url) {
 return fetch(url).then(response => {
  if (!response.ok) throw new Error('Schrift konnte nicht geladen werden');
  return response.blob();
 }).then(blob => new Promise((resolve, reject) => {
  const reader = new FileReader();
  reader.onload = () => resolve(`@font-face{font-family:${family};font-weight:${weight};src:url(${reader.result}) format('woff2')}`);
  reader.onerror = reject;
  reader.readAsDataURL(blob);
 }));
}
ACT.farbenExport = async function(_, button) {
 const art = $('#farben-art svg');
 const status = $('.farben-status');
 if (farbenExporting || !art || !status) return;
 farbenExporting = true;
 button.disabled = true;
 status.textContent = 'Deine Karte wird gemalt …';
 const date = S.colors.valencia.cardDate || today();
 let imageUrl;
 try {
  const svg = art.cloneNode(true);
  svg.setAttribute('width', '1800');
  svg.setAttribute('height', '1320');
  const css = document.createElementNS(svg.namespaceURI, 'style');
  css.textContent = (await Promise.all([
   postcardFont('Caveat', 700, 'fonts/caveat-latin-700-normal.woff2'),
   postcardFont('Figtree', 800, 'fonts/figtree-latin-800-normal.woff2')
  ])).join('\n');
  svg.prepend(css);
  imageUrl = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)], {type:'image/svg+xml'}));
  const image = new Image();
  image.src = imageUrl;
  await image.decode();
  const canvas = PC.cv(1920, 1440);
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#fffef8';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(image, 60, 60);
  const png = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
  if (!png) throw new Error('Bild konnte nicht erstellt werden');
  const link = document.createElement('a');
  link.href = URL.createObjectURL(png);
  link.download = `Valencia-${date}.png`;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 5000);
  status.textContent = 'Die Bilddatei ist fertig.';
 } catch (_) {
  status.textContent = 'Die Karte konnte nicht gespeichert werden. Versuch es noch einmal.';
 } finally {
  if (imageUrl) URL.revokeObjectURL(imageUrl);
  farbenExporting = false;
  button.disabled = false;
 }
};
