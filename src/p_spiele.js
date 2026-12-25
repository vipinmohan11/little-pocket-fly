/* ===== Spiele: Dice Arcade (spiele/index.html) läuft in einem iframe über der App.
   Eigener Spielstand in localStorage 'diceArcade.v1'; die Übersicht hier liest ihn nur. ===== */
var DICE=[
 ['drop','Dice Drop','🎲','Stapel Würfel. Drei gleiche platzen!'],
 ['fit','Dice Fit','🧩','Zieh Formen aufs Feld und mach Reihen voll.'],
 ['garden','Dice Garden','🌸','Verbinde drei gleiche und lass Blumen wachsen.'],
 ['match','Dice Match','💎','Tausch Würfel, bilde Dreier, bau Bomben.'],
 ['shot','Dice Shot','🎯','Ziel genau und räum die Würfelwand ab.'],
 ['rush','Dice Rush','⚡','Sortier schnell! Es wird immer flotter.'],
 ['tower','Dice Tower','🗼','Tipp im richtigen Moment und bau hoch.'],
 ['duel','Dice Duel','⚔️','Besiege Roboter Bolt. Zwei Siege reichen.']];
function diceStars(id){var st={};try{st=(JSON.parse(localStorage.getItem('diceArcade.v1'))||{}).stars[id]||{}}catch(e){}
 var l=1,n=0;while(l<50&&st[l]>0)l++;Object.keys(st).forEach(function(k){n+=st[k]});return{l:l,n:n}}
ROUTES.spiele=function(){
 var cards=DICE.map(function(g){var p=diceStars(g[0]);return '<a class="btile" href="#/spiele/'+g[0]+'"><span class="fic">'+g[2]+'</span><span class="ft"><b>'+g[1]+'</b><small>'+g[3]+'</small></span><span class="sp-lv"><b>Level '+p.l+'</b><small>★ '+p.n+'</small></span></a>'}).join('');
 return '<div class="scr"><div class="hd"><div class="t"><span class="lab">Ohne Internet</span><h1 class="disp">Spiele</h1></div></div><div class="bd sp-bd"><div class="sp-grid">'+cards+'</div><a class="b sp-all" href="#/spiele/alle">Tagesgeschenk, Shop &amp; Einstellungen</a></div></div>'};
ROUTES['post:spiele']=function(args){spielFrame(args[0])};
function spielFrame(id){var f=$('#spiel');
 if(!id){if(f)f.remove();return}
 if(!f||f.dataset.id!==id){if(f)f.remove();f=document.createElement('iframe');f.id='spiel';f.dataset.id=id;f.title='Spiele';f.src='spiele/index.html#'+id;document.body.appendChild(f)}
 f.style.zoom=1/UIZ} /* die Spiele passen sich selbst an, ohne den App-Zoom */
window.addEventListener('hashchange',function(){var r=parseHash();if(r.name!=='spiele')spielFrame()});
window.addEventListener('message',function(e){if(e.origin===location.origin&&e.data==='dice:exit')location.hash='#/spiele'});
