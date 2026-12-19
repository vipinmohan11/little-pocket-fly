/* ===== Stadtplan: restored offline map from the family plan (sea, coast, avenues, parks, districts, all places, zoom/pan, GPS) + optional street map with WLAN ===== */
var MB, MCF, MSC, MH;
var MW = 1000;
function MX(lng){return +((lng-MB.w)*MCF*MSC).toFixed(1)}function MY(lat){return +((MB.n-lat)*MSC).toFixed(1)}
var ME=null,MSEL=null,MTAB='route';

function mapAnchorPoints(day) {
 const active = stopsAct(day);
 // Keep the map usable when every stop has been moved or skipped.
 return active.length ? active : CITY.find(item => item.id === day.id).stops;
}
function fitMap(day) {
 const anchor = mapAnchorPoints(day);
 const center = anchor[anchor.length - 1];
 const point = STOPID[MSEL] || center;
 const near = anchor.concat(day.extras, point).filter(place => kmd(place, point) < 40);
 const latitudes = near.map(place => place.lat);
 const longitudes = near.map(place => place.lng);
 const padding = .004;
 let n = Math.max(...latitudes) + padding, s = Math.min(...latitudes) - padding;
 let w = Math.min(...longitudes) - padding, e = Math.max(...longitudes) + padding;
 if (n-s < .012) { const mid=(n+s)/2; n=mid+.006; s=mid-.006; }
 if (e-w < .012) { const mid=(e+w)/2; e=mid+.006; w=mid-.006; }
 MB = {n,s,w,e};
 MCF = Math.cos((n+s)/2 * Math.PI/180);
 MSC = MW/((e-w)*MCF);
 MH = Math.round((n-s)*MSC);
}
function mapSvg(day) {
 const active = stopsAct(day);
 const extras = S.stadt.showX ? day.extras.filter(place => !S.stadt.skip[place.id]) : [];
 const visible = new Set(active.concat(extras).map(place => place.id));
 fitMap(day);
 let svg = `<svg viewBox="0 0 ${MW} ${MH}" style="width:${S.stadt.zoom*100}%;height:auto" role="img" aria-label="Karte"><rect width="${MW}" height="${MH}" fill="#F3EEE2"/>`;
 for (let x=0; x<MW; x+=26) svg += `<path d="M${x} 0v${MH}" stroke="#E7E0D0" stroke-opacity=".5"/>`;
 Object.values(STOPID).forEach(place => {
  if (!visible.has(place.id) && !S.stadt.skip[place.id]) svg += `<circle cx="${MX(place.lng)}" cy="${MY(place.lat)}" r="5" fill="#8796A3" opacity=".4"/>`;
 });
 if (active.length > 1) svg += `<polyline points="${active.map(place => `${MX(place.lng)},${MY(place.lat)}`).join(' ')}" fill="none" stroke="#2779A7" stroke-width="5" stroke-dasharray="2 10" stroke-linecap="round"/>`;
 active.concat(extras).forEach((place, index) => {
  const x = MX(place.lng), y = MY(place.lat);
  const extra = index >= active.length;
  const radius = extra ? 13 : 17;
  const selected = MSEL === place.id, done = S.stadt.done[place.id];
  const fill = done ? '#49C5B6' : extra ? '#ECD06F' : place.k === 'eat' ? '#FFFDF8' : '#13324A';
  const text = done || extra || place.k === 'eat' ? '#13324A' : '#fff';
  svg += `<g data-act="mapSel" data-a="${place.id}" style="cursor:pointer">
   <circle cx="${x}" cy="${y}" r="${radius+14}" fill="transparent"/>
   ${selected ? `<circle cx="${x}" cy="${y}" r="${radius+9}" fill="#FF6A52" opacity=".25"/>` : ''}
   <circle cx="${x}" cy="${y}" r="${radius}" fill="${fill}" stroke="${selected?'#FF6A52':'#13324A'}" stroke-width="${selected?5:2.5}"/>
   <text x="${x}" y="${y+5.5}" font-size="${extra?13:16}" font-weight="800" text-anchor="middle" fill="${text}" font-family="Figtree">${done?'✓':extra?'+':index+1}</text></g>`;
 });
 if (ME) svg += `<circle cx="${MX(ME.lng)}" cy="${MY(ME.lat)}" r="28" fill="#2779A7" opacity=".18"/><circle cx="${MX(ME.lng)}" cy="${MY(ME.lat)}" r="11" fill="#2779A7" stroke="#fff" stroke-width="4"/>`;
 return svg + '</svg>';
}
function kmd(a,b){var r=Math.PI/180,dl=(b.lat-a.lat)*r,dn=(b.lng-a.lng)*r;var x=Math.sin(dl/2)*Math.sin(dl/2)+Math.cos(a.lat*r)*Math.cos(b.lat*r)*Math.sin(dn/2)*Math.sin(dn/2);return 12742*Math.asin(Math.sqrt(x))}
function walkKm(a,b){return kmd(a,b)*1.3}
function minsOf(k){return Math.max(1,Math.round(k/4.3*60))}
function fmtKm(k){return k<1?Math.round(k*100)*10+' m':fmt(k.toFixed(1))+' km'}
function qn(n){return encodeURIComponent(n.replace(/\s*\(.*?\)/g,'')+', '+(PCITY[n]||'Spanien'))}
function mapsUrl(n){return 'https://www.google.com/maps/search/?api=1&query='+qn(n)}
function dirUrl(a,b){return 'https://www.google.com/maps/dir/?api=1&travelmode=walking&origin='+(a.n?qn(a.n):a.lat+','+a.lng)+'&destination='+qn(b.n)}
function dayKm(d){var t=0;for(var i=1;i<d.stops.length;i++){if(!TRANSIT[d.id+':'+d.stops[i].id]){var distance=walkKm(d.stops[i-1],d.stops[i]);if(distance<=30)t+=distance}}return t}
function routeLinks(d){var st=d.stops,parts=[],i=0;while(i<st.length-1){parts.push(st.slice(i,i+5));i+=4}
 return parts.map(function(seg,pi){var u='https://www.google.com/maps/dir/?api=1&travelmode=walking&origin='+qn(seg[0].n)+'&destination='+qn(seg[seg.length-1].n);var mid=seg.slice(1,-1);if(mid.length)u+='&waypoints='+mid.map(function(s){return qn(s.n)}).join('%7C');
 return '<a class="b s" href="'+u+'" target="_blank" rel="noopener">Route '+(pi+1)+'/'+parts.length+' ↗</a>'}).join('')}
function cityOrd(i){var o=S.stadt.order;return o&&o[i]!=null?o[i]:i}

function itineraryIds(day) {
 const edited = S.stadt.routes[day.id];
 const ids = Array.isArray(edited) ? edited : day.stops.map(stop => stop.id).concat(S.stadt.add[day.id] || []);
 return Array.from(new Set(ids)).filter(id => Object.hasOwn(STOPID, id));
}
function CT(slot) {
 const day = CITY[cityOrd(slot)] || CITY[0];
 const ids = itineraryIds(day);
 const stops = ids.map(id => {
  const stop = STOPID[id];
  return stop.day === CITY.indexOf(day) ? stop : {...stop, t:''};
 });
 const extras = day.extras.filter(place => !ids.includes(place.id) &&
  !CITY.some(other => other !== day && itineraryIds(other).includes(place.id)));
 return {...day, stops, extras};
}
function stopsAct(day) { return day.stops.filter(stop => !S.stadt.skip[stop.id]); }
function stadtStopSlot(id, preferred) {
 const slots = CITY.map((_, slot) => slot);
 const matches = slot => CT(slot).stops.some(stop => stop.id === id);
 if (preferred != null && matches(preferred)) return preferred;
 const planned = slots.find(matches);
 if (planned != null) return planned;
 return slots.find(slot => CT(slot).extras.some(stop => stop.id === id));
}
function selectStadtPlace(id) {
 const preferred = stadtDay();
 const slot = stadtStopSlot(id, preferred);
 if (slot == null) return false;
 MSEL = id;
 S.stadt.day = slot;
 S.stadt.autoFor = today();
 MTAB = CT(slot).stops.some(stop => stop.id === id) ? 'route' : 'mehr';
 return true;
}
function stadtDay(){var td=tripDayOf(today());if(S.stadt.auto!==false&&td>-1&&td<CITY.length&&S.stadt.autoFor!==today()){S.stadt.day=td;S.stadt.autoFor=today()}return Math.min(CITY.length-1,Math.max(0,S.stadt.day))}

ROUTES.stadt = function() {
 const slot = stadtDay(), day = CT(slot);
 const active = stopsAct(day);
 const days = seg(CITY.map((_, i) => [String(i), 'Tag '+(i+1)]), String(slot), 'stadtDay');
 const done = active.filter(stop => S.stadt.done[stop.id]).length;
 const picked = day.stops.concat(day.extras).find(stop => stop.id === MSEL);
 if (!picked) MSEL = null;
 const useOnlineMap = S.stadt.osm && navigator.onLine;
 const mapPanel = useOnlineMap ? osmFrame(day) : `<div id="mapbox" class="scroll">${mapSvg(day)}</div>`;
 const colorLink = day.id === 'm4' || active.some(stop => VALENCIA_PROMPTS.some(prompt => prompt.id === stop.id));
 const tabs = seg([['route','Route'], ['such','Suchliste'], ['mehr','Mehr'], ['tipps','Tipps']], MTAB, 'stadtTab');
 const panel = MTAB === 'such' ? suchHtml(day) : MTAB === 'mehr' ? mehrHtml(day) : MTAB === 'tipps' ? tippsHtml() : routeHtml(day);
 return screen(head('STADTPLAN · '+esc(S.trip.name).toUpperCase(), 'Unsere Route', '/', days), `
  <div class="stadt-layout">
   <section class="dark stadt-summary">
    <span class="lab">Tag ${slot+1} · ${esc(day.area)}</span>
    <h2 class="disp">${esc(day.title)}</h2>
    <p>${esc(day.lede)}</p>
    <div class="wrap stadt-stats">
     <span>${fmt(dayKm({...day, stops:active}).toFixed(1))} km zu Fuß</span>
     <span>${done} von ${active.length} besucht</span>
    </div>
    <div class="wrap stadt-actions">
     <button class="b plan-b-trigger" data-act="planB">${fieldIcon(PLAN_B_ICONS.change)} Heute anders</button>
     <button class="b s" data-act="daySwap">Tag tauschen</button>
     <button class="b s" data-act="stopAdd">Stopp hinzufügen</button>
    </div>
   </section>
   <div class="pn stadt-map">
    ${mapPanel}
    <div class="stadt-map-tools">
     <button class="chip${useOnlineMap?'':' on'}" data-act="mapOsm" data-a="0">Reisekarte</button>
     <button class="chip${useOnlineMap?' on':''}" data-act="mapOsm" data-a="1">Straßenkarte (WLAN)</button>
     ${useOnlineMap?'':'<button class="chip" data-act="mapX">+ Extras</button>'}
     <button class="chip" data-act="mapGps">Ich bin hier</button>
    </div>
    ${useOnlineMap?'':`<div class="stadt-zoom">
     <button class="ib" data-act="mapZoom" data-a="1" aria-label="Vergrößern">+</button>
     <button class="ib" data-act="mapZoom" data-a="-1" aria-label="Verkleinern">−</button>
    </div>`}
    ${picked ? selPop(picked, slot, !day.stops.some(stop => stop.id === picked.id)) : ''}
   </div>
   <div class="stadt-route">
    ${colorLink ? '<a class="b s stadt-colors" href="#/farben">Farbensuche in Valencia</a>' : ''}
    ${tabs}
    <div class="pn scroll stadt-route-list" data-keep="stadtlist">${panel}</div>
   </div>
  </div>`);
};
ROUTES['post:stadt'] = function() {
 const box = $('#mapbox');
 if (!box) return;
 const day = CT(stadtDay());
 const points = MSEL && STOPID[MSEL] ? [STOPID[MSEL]] : mapAnchorPoints(day);
 const center = points.reduce((sum, point) => [sum[0]+MX(point.lng),sum[1]+MY(point.lat)], [0,0]);
 const width = box.clientWidth*S.stadt.zoom;
 const height = width*MH/MW;
 box.scrollLeft = center[0]/points.length/MW*width-box.clientWidth/2;
 box.scrollTop = center[1]/points.length/MH*height-box.clientHeight/2;
};
function osmFrame(day) {
 const points = STOPID[MSEL] ? [STOPID[MSEL]] : mapAnchorPoints(day);
 const lat = points.map(point => point.lat), lng = points.map(point => point.lng);
 const pad = .004;
 const bbox = [Math.min(...lng)-pad, Math.min(...lat)-pad, Math.max(...lng)+pad, Math.max(...lat)+pad].join(',');
 const marker = STOPID[MSEL] ? '&marker='+STOPID[MSEL].lat+','+STOPID[MSEL].lng : '';
 return `<iframe title="Straßenkarte" src="https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik${marker}"></iframe>`;
}
function selPop(stop, slot, extra) {
 const done = S.stadt.done[stop.id];
 const skip = S.stadt.skip[stop.id];
 const label = extra ? stop.cat : [KIND[stop.k], stop.t].filter(Boolean).join(' · ');
 return `<div class="stadt-map-pop">
  <div><span class="lab">Tag ${slot+1} · ${esc(label || KIND[stop.k])}</span>
   <b>${esc(pdisp(stop))}</b><span>${esc(stop.kid)}</span></div>
  <div class="col" style="gap:6px">
   ${skip ? '<span class="lab">Ausgelassen</span>' : `<button class="b s ${done?'t':'p'}" data-act="stadtDone" data-a="${stop.id}">${done?'Besucht ✓':'Hier gewesen'}</button>`}
   <a class="b s" href="${ME?dirUrl(ME,stop):mapsUrl(stop.n)}" target="_blank" rel="noopener">${ME?'Weg dorthin ↗':'Google Maps ↗'}</a>
  </div>
  <button class="ib" data-act="mapSel" data-a="" aria-label="Schließen">×</button>
 </div>`;
}
function routeStop(stop, index) {
 const done = S.stadt.done[stop.id];
 const selected = MSEL === stop.id;
 return `<div id="st-${stop.id}" class="stadt-stop">
  <button class="stadt-stop-number" data-act="stadtDone" data-a="${stop.id}" aria-pressed="${!!done}" aria-label="Besucht: ${esc(pdisp(stop))}">${done?'✓':index+1}</button>
  <div><button class="stadt-stop-name" data-act="mapSel" data-a="${selected?'':stop.id}">
   <b>${esc(pdisp(stop))}</b><span class="lab">${KIND[stop.k]}${stop.t?' · '+esc(stop.t):''}</span>
  </button>${selected?stopDetail(stop):''}</div>
  <button class="stadt-stop-skip" data-act="stopSkip" data-a="${stop.id}" aria-label="${esc(pdisp(stop))} auslassen" title="Stopp auslassen">${fieldIcon(PLAN_B_ICONS.skip)}</button>
 </div>`;
}
function routeHtml(day) {
 const active = stopsAct(day);
 const skipped = day.stops.filter(stop => S.stadt.skip[stop.id]);
 const route = active.map((stop, index) => {
  const previous = active[index-1];
  const leg = previous ? legText(day, previous, stop) : '';
  return (leg ? `<div class="stadt-leg">${esc(leg)}</div>` : '') + routeStop(stop, index);
 }).join('');
 const skippedList = skipped.length ? `<section class="stadt-skipped"><h3>Ausgelassen</h3>${skipped.map(stop =>
  `<div><span><b>${esc(pdisp(stop))}</b>${S.stadt.done[stop.id] || S.mu.met[stop.id] ? '<small>Schon besucht</small>' : ''}</span>
   <button class="b s" data-act="stopSkip" data-a="${stop.id}" aria-label="${esc(pdisp(stop))} wieder aufnehmen">Wieder aufnehmen</button></div>`
 ).join('')}</section>` : '';
 return (route || '<p class="stadt-empty">Keine Stopps eingeplant.</p>') + skippedList +
  `<div class="wrap stadt-external-routes">${routeLinks({...day, stops:active})}</div>`;
}
function legText(day, previous, stop) {
 const travel = TRANSIT[day.id+':'+stop.id];
 if (travel) return travel;
 const distance = walkKm(previous, stop);
 return distance > 30 ? 'Weiterfahrt einplanen' : `zu Fuß ${minsOf(distance)} Min. · ${fmtKm(distance)}`;
}
function stopDetail(s){return '<div style="margin-top:6px;font-size:16px"><div style="background:var(--sand);border-radius:12px;padding:8px 10px;font-weight:700">'+esc(s.kid)+'</div><details style="margin-top:6px"><summary class="lab" style="cursor:pointer;padding:4px 0">Info für Eltern (Englisch)</summary><p style="margin:4px 0">'+esc(s.why)+'</p><p class="muted"><b>Preis:</b> '+esc(s.c)+(s.h?' · <b>Zeiten:</b> '+esc(s.h):'')+'</p>'+(s.tip?'<p class="muted"><b>Tip:</b> '+esc(s.tip)+'</p>':'')+'</details></div>'}
function suchHtml(d){var n=d.spot.filter(function(_,i){return S.wes.spot[d.id+'-'+i]}).length;return '<div class="row" style="padding:6px 4px"><b>Such-Liste von Tag '+(stadtDay()+1)+'</b><div class="sp"></div><span class="lab">'+n+'/'+d.spot.length+'</span></div>'+d.spot.map(function(s,i){var k=d.id+'-'+i,on=S.wes.spot[k];return '<button class="ck'+(on?' on':'')+'" data-act="spotTick" data-a="'+k+'"><span class="bx">'+(on?CHECK:'')+'</span><span class="tx">'+esc(s)+'</span></button>'}).join('')+'<p class="muted" style="font-size:15px;margin:10px 4px">Alles gefunden? Das gibt einen Stempel im Reisepass.</p>'}
function mehrHtml(d){return '<div class="lab" style="padding:6px 4px">Wenn noch Zeit ist</div>'+d.extras.map(function(s){var open=MSEL===s.id;return '<div id="st-'+s.id+'" style="padding:6px 4px;border-top:1px solid var(--line)"><button data-act="mapSel" data-a="'+(open?'':s.id)+'" style="text-align:left;width:100%"><span class="tag" style="background:#ECD06F">'+esc(s.cat)+'</span> <b>'+esc(pdisp(s))+'</b></button>'+(open?stopDetail(s):'')+'</div>'}).join('')+
 '<div class="lab" style="padding:12px 4px 4px">Wenn es regnet</div><ul style="margin:0;padding-left:20px;font-size:16px">'+d.rain.map(function(r){return '<li>'+esc(r)+'</li>'}).join('')+'</ul><div class="lab" style="padding:12px 4px 4px">Wusstest du?</div><ul style="margin:0;padding-left:20px;font-size:16px">'+d.facts.map(function(r){return '<li>'+esc(r)+'</li>'}).join('')+'</ul>'}
function tippsHtml(){return STADT_TIPS.map(function(t,i){return '<details'+(i===0?' open':'')+' style="border-top:1px solid var(--line);padding:8px 4px"><summary style="font-weight:800;cursor:pointer">'+t[0]+'</summary><div style="font-size:16px">'+t[1]+'</div></details>'}).join('')+'<p class="muted" style="font-size:14px;margin:8px 4px">Preise und Zeiten Oktober 2026. Nur auf offiziellen Seiten buchen.</p>'}
ACT.stadtDay=function(i){S.stadt.day=+i;S.stadt.autoFor=today();MSEL=null;save();rerender();ROUTES['post:stadt']()};
ACT.stadtTab=function(t){MTAB=t;rerender()};

ACT.mapSel = function(id) {
 if (id) { if (!selectStadtPlace(id)) return; }
 else MSEL = null;
 rerender();
};
ACT.mapZoom=function(z){var box=$('#mapbox');var fx=box?(box.scrollLeft+box.clientWidth/2)/box.scrollWidth:.5,fy=box?(box.scrollTop+box.clientHeight/2)/box.scrollHeight:.5;
 S.stadt.zoom=Math.max(1,Math.min(4,S.stadt.zoom*(+z>0?1.35:1/1.35)));save();rerender();box=$('#mapbox');if(box){box.scrollLeft=fx*box.scrollWidth-box.clientWidth/2;box.scrollTop=fy*box.scrollHeight-box.clientHeight/2}};
ACT.mapX=function(){S.stadt.showX=!S.stadt.showX;save();rerender()};
ACT.mapOsm=function(v){S.stadt.osm=v==='1';save();rerender();ROUTES['post:stadt']()};
ACT.stadtDone=function(id){S.stadt.done[id]=!S.stadt.done[id];if(!S.stadt.done[id])delete S.stadt.done[id];else{ev('stop',1,id);toast(S.names.mascot+' hakt '+pname(id)+' ab.')}save();rerender()};
ACT.spotTick=function(k){S.wes.spot[k]=!S.wes.spot[k];if(!S.wes.spot[k])delete S.wes.spot[k];save();rerender()};

ACT.mapGps = function() {
 if (!navigator.geolocation) { toast('GPS ist hier nicht verfügbar.'); return; }
 toast('Suche deinen Standort …');
 navigator.geolocation.getCurrentPosition(function(position) {
  const current = {lat:position.coords.latitude,lng:position.coords.longitude};
  const nearby = CITY.flatMap((_, slot) => {
   const day = CT(slot);
   return stopsAct(day).concat(day.extras.filter(stop => !S.stadt.skip[stop.id]));
  }).filter(stop => kmd(current, stop) < 25);
  nearby.sort((a,b) => kmd(current,a) - kmd(current,b));
  if (!nearby.length) { toast('Kein eingeplanter Ort ist in der Nähe.'); return; }
  ME = current;
  selectStadtPlace(nearby[0].id);
  rerender();
 }, function() { toast('Standort nicht gefunden. GPS erlauben?'); },
 {enableHighAccuracy:true,timeout:10000,maximumAge:60000});
};
ACT.stopSkip = function(id) { ACT.planBToggle(id); };
ACT.daySwap=function(){var di=stadtDay();sheet('<h2 class="disp" style="font-size:30px">Tag tauschen</h2><p class="muted" style="margin:6px 0 12px">Tag '+(di+1)+' mit einem anderen Tag tauschen. Nichts geht verloren, abgehakte Orte bleiben abgehakt.</p><div class="col" style="gap:6px">'+CITY.map(function(_,i){if(i===di)return '';var c=CITY[cityOrd(i)];return '<button class="b" data-act="daySwapGo" data-a="'+i+'" style="justify-content:flex-start;height:auto;padding:10px 16px;text-align:left;border-radius:16px"><span><b>Tag '+(i+1)+'</b> · '+esc(c.title)+'</span></button>'}).join('')+'</div><button class="b" data-act="closeSheetGo" style="margin-top:10px;width:100%">Abbrechen</button>')};
ACT.daySwapGo=function(j){var di=stadtDay(),a=cityOrd(di),b=cityOrd(+j);S.stadt.order[di]=b;S.stadt.order[+j]=a;MSEL=null;save();closeSheet();rerender();ROUTES['post:stadt']();toast('Tag '+(di+1)+' und Tag '+(+j+1)+' getauscht.')};
ACT.stopAdd=function(){var di=stadtDay(),d=CT(di),have={};d.stops.forEach(function(s){have[s.id]=1});
 var h='<h2 class="disp" style="font-size:30px">Stopp hinzufügen</h2><p class="muted" style="margin:6px 0 10px">Ein Ort aus einem anderen Tag oder aus „Wenn noch Zeit ist“ kommt an das Ende von Tag '+(di+1)+'.</p><div style="max-height:52vh;overflow:auto" class="col" data-keep="addl">';
 CITY.forEach(function(c,i){var items=c.stops.concat(c.extras).filter(function(s){return !have[s.id]});if(!items.length)return;h+='<span class="lab" style="margin-top:6px">'+esc(i===cityOrd(di)?'Wenn noch Zeit ist':c.title)+'</span>'+items.map(function(s){return '<button class="b" data-act="stopAddGo" data-a="'+s.id+'" style="justify-content:flex-start;height:auto;padding:8px 14px;text-align:left;border-radius:14px"><span><b>'+esc(pdisp(s))+'</b> <span class="muted" style="font-size:14px">'+KIND[s.k]+'</span></span></button>'}).join('')});
 sheet(h+'</div><button class="b" data-act="closeSheetGo" style="margin-top:10px;width:100%">Schließen</button>')};

ACT.stopAddGo = function(id) {
 const day = CT(stadtDay());
 if (!Object.hasOwn(STOPID,id) || day.stops.some(stop => stop.id === id)) return;
 S.stadt.routes[day.id] = day.stops.map(stop => stop.id).concat(id);
 planBFinish(pdisp(STOPID[id])+' ist jetzt dabei.');
};
