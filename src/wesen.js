/* ===== Wunderwesen: Entdeckungen entlang der Reise. Entry: [id, category, name, stop id (Stadtplan) or '', fact, task, question, options, answer index] ===== */
var WCATS=[['kunst','Kunst & Bauwerke','#ECD06F',IC.dragon],['legend','Legenden','#B5D5FF',IC.book],['tiere','Tiere & Natur','#B1EAC4',IC.paw],['muster','Mosaik & Muster','#FFB288',IC.tile],['meer','Hafen & Meer','#9ACDEB',IC.sun],['essen','Lecker','#FF6A52',IC.food],['worte','Katalanisch','#49C5B6',IC.chat]];
var WESEN = [];
CITY.forEach(function(day) {
 day.stops.concat(day.extras).forEach(function(stop) {
  if (!stop.q) return;
  var category = {meer:'meer', essen:'essen', park:'tiere', kunst:'kunst'}[stop.th] || 'legend';
  WESEN.push({
   id: 'w_' + stop.id, c: category, n: stop.n, stop: stop.id,
   txt: stop.kid, task: 'Geh hin, schau dich um und finde es.', q: stop.q[0], o: stop.q.slice(1), a: 0
  });
 });
});
