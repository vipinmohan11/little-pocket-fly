/* ===== Schneekugeln (im Reisepass): vereist, bis ein Reise-Ziel geschafft ist. Das Flugzeug ist von Anfang an offen.
   Gezählt wird ab dem ersten Start dieser Funktion, damit alte Reisen nicht alles sofort öffnen.
   S.kugel={base:{id:Zählerstand},done:{id:Datum = Ziel erreicht},open:{id:Datum = Eis weggewischt}}
   Der 3D-Teil liegt in schneekugel.js (offline im Service Worker) und wird erst beim Öffnen geladen. ===== */
var KG_AN=false; /* vorerst ausgeblendet; true zeigt Knopf, Zeile im Pass und Hinweise wieder. Fortschritt und Kugeln bleiben gespeichert. */
var KG_DB='koffer_kugeln';
function kgCnt(k){return (S.mu.cnt&&S.mu.cnt[k])||0}
var KG_ZIELE=[
 {id:'flugzeug',motiv:'flugzeug',ring:'rot',sockel:'marmor',text:'Gute Reise',von:0,ziel:'Diese Kugel gehört dir schon.'},
 {id:'koffer',motiv:'koffer',ring:'gold',sockel:'eiche',flocken:'konfetti',text:'Kofferforscher',von:20,roh:1,n:function(){return packStats('kind').d},ziel:'Pack 20 von deinen Sachen ein'},
 {id:'schneemann',motiv:'schneemann',ring:'silber',sockel:'blau',text:'Testpilot',von:5,n:function(){return kgCnt('throw')},ziel:'Mach 5 Testflüge im Tüftel-Hangar'},
 {id:'ballon',motiv:'ballon',ring:'kupfer',sockel:'gruen',flocken:'gold',text:'Hoch hinaus',von:8,n:function(){return kgCnt('chal')},ziel:'Löse 8 Aufgaben in „Wie fliegt das?“'},
 {id:'tanne',motiv:'tanne',ring:'gold',sockel:'nussbaum',text:'Frohes Fest',von:2,n:function(){return S.mu.qdone||0},ziel:'Schaffe 2 Tagesaufträge'},
 {id:'leuchtturm',motiv:'leuchtturm',ring:'silber',sockel:'eiche',text:'Am Meer',von:5,n:function(){return kgCnt('stop')},ziel:'Besuche 5 Orte auf deiner Reise'},
 {id:'haus',motiv:'haus',ring:'kupfer',sockel:'nussbaum',text:'Meine Reise',von:3,n:function(){return kgCnt('mem')},ziel:'Schreib 3 Erinnerungen ins Reise-Tagebuch'},
 {id:'fuchs',motiv:'fuchs',ring:'schwarz',sockel:'marmor',flocken:'sterne',text:'Farbenfuchs',von:3,roh:1,n:function(){return Object.keys(S.colors.valencia.picks||{}).length},ziel:'Finde alle 3 Farben in Valencia'},
 {id:'malen',von:3,n:function(){return kgCnt('stop')},ziel:'Eigene Figur malen: Besuche 3 Orte'},
 {id:'foto',von:5,n:function(){return kgCnt('mem')},ziel:'Eigenes Foto: Schreib 5 Erinnerungen'}
];
function kgS(){var k=S.kugel||(S.kugel={});['base','done','open'].forEach(function(x){if(!k[x])k[x]={}});if(!k.open.flugzeug)k.done.flugzeug=k.open.flugzeug=today();
 KG_ZIELE.forEach(function(z){if(z.n&&!z.roh&&k.base[z.id]===undefined)k.base[z.id]=z.n()});return k}
function kgStand(z){var k=kgS();return !z.n||k.done[z.id]?z.von:Math.max(0,Math.min(z.von,z.n()-(z.roh?0:k.base[z.id])))}
function kgFig(){return KG_ZIELE.filter(function(z){return z.motiv})}
function kgOffen(){return kgFig().filter(function(z){return kgS().open[z.id]}).length}
function kgReif(){return kgFig().filter(function(z){return kgS().done[z.id]&&!kgS().open[z.id]}).length}
function kgCheck(silent){if(!KG_AN)return;var k=kgS(),neu=[];KG_ZIELE.forEach(function(z){if(k.done[z.id]||kgStand(z)<z.von)return;k.done[z.id]=today();neu.push(z)});
 if(neu.length){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}if(!silent)setTimeout(function(){kgToast(neu[0])},900)}}
function kgToast(z){$$('.stampt').forEach(function(x){x.remove()});var e=document.createElement('a');e.className='stampt';e.href='#/kugeln';e.innerHTML='<span class="sm" style="display:grid;place-items:center">'+kgIcon(44)+'</span><span><span class="lab">Geschafft</span><br><b>'+(z.motiv?'Eine Schneekugel taut auf':z.id==='malen'?'Du kannst Figuren malen':'Du kannst Fotos einsetzen')+'</b><br><span class="muted" style="font-size:15px">Tippe hier</span></span>';document.body.appendChild(e);setTimeout(function(){e.remove()},3500)}
function kgIcon(s){return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 48 48" aria-hidden="true"><path d="M13 38h22l4 7H9z" fill="#C8372D"/><circle cx="24" cy="21" r="18" fill="#DDEBF3" stroke="#13324A" stroke-width="2.4"/><path d="M8.500 29.500c5-4 10-1 15.500-2s10-2.500 15.500 1A18 18 0 018.500 29.500z" fill="#fff"/><path d="M24 8l7 10h-4l6 9H15l6-9h-4z" fill="#2E9466"/><g fill="#fff"><circle cx="14" cy="15" r="1.700"/><circle cx="35" cy="14" r="1.700"/><circle cx="37" cy="23" r="1.500"/></g></svg>'}
/* kleiner runder Knopf für den Reisepass */
function kgKnopf(){if(!KG_AN)return '';var n=kgReif();return '<a href="#/kugeln" class="kg-kn" aria-label="Schneekugeln, '+kgOffen()+' von '+kgFig().length+' frei">'+kgIcon(40)+(n?'<i>'+n+'</i>':'')+'</a>'}

var KG_L=null,kgLay=null;
function kgLade(){if(window.Schneekugel)return Promise.resolve(window.Schneekugel);if(KG_L)return KG_L;
 KG_L=new Promise(function(ok,no){var s=document.createElement('script');s.src='schneekugel.js';s.onload=function(){window.Schneekugel?ok(window.Schneekugel):no()};s.onerror=no;document.head.appendChild(s)});KG_L.catch(function(){KG_L=null});return KG_L}
function kgZu(){var l=kgLay;if(!l)return;kgLay=null;try{window.Schneekugel.schliessen()}catch(e){}l.remove()}
ROUTES.kugeln=function(){if(!KG_AN){setTimeout(function(){location.replace('#/samm')},0);return screen(head('REISEPASS','Dein Reisepass','/'),'')}return screen(head('REISEPASS','Schneekugeln','/samm'),'<div class="pn pad" id="kgtxt"><p class="muted">Die Schneekugeln werden geholt …</p></div>')};
ROUTES['post:kugeln']=function(){if(!KG_AN)return;CLEAN.push(function(){setTimeout(function(){if(parseHash().name!=='kugeln')kgZu()},0)});if(kgLay)return;
 kgLade().then(function(SK){if(parseHash().name!=='kugeln'||kgLay)return;var k=kgS(),lay=kgLay=document.createElement('div');lay.className='kg-lay';document.body.appendChild(lay);
  return SK.oeffnen({ziel:lay,speicher:KG_DB,
   aufgaben:KG_ZIELE.map(function(z){return{id:z.id,motiv:z.motiv,ring:z.ring,sockel:z.sockel,flocken:z.flocken,text:z.text,ziel:z.ziel,von:z.von,stand:kgStand(z),erreicht:!!k.done[z.id],offen:!!k.open[z.id]}}),
   onFrei:function(id){kgS().open[id]=today();save()},
   onSchliessen:function(){if(kgLay!==lay)return;kgLay=null;lay.remove();location.hash='#/samm'}})
 }).catch(function(){var t=$('#kgtxt');if(t)t.innerHTML='<p>Die Schneekugeln konnten nicht geladen werden. Öffne die App einmal mit WLAN.</p>'})};
/* selbst gebaute Kugeln kommen mit in die Sicherungsdatei */
function kgBackup(){if(!KG_AN&&!(S.kugel&&Object.keys(S.kugel.open||{}).length))return Promise.resolve(null);return kgLade().then(function(SK){return SK.sichern(KG_DB)}).then(function(d){return d.kugeln.length?d:null}).catch(function(){return null})}
function kgRestore(d){if(d)kgLade().then(function(SK){return SK.wiederherstellen(d,KG_DB)}).catch(function(){})}
