/* ===== v1.5.0: Vor dem Fund kommt eine Frage. Erster Eintrag = richtige Antwort, die Reihenfolge wird gemischt. Falsch = nur ein Tipp, keine Strafe. ===== */
var PQ=null;
function pqShuffle(a){var o=a.map(function(t,i){return{t:t,ok:i===0}});for(var i=o.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),x=o[i];o[i]=o[j];o[j]=x}return o}
var HERE_REAL=ACT.here;
ACT.here=function(id){var stp=id?STOPID[id]:nextStop();
 if(!stp)return HERE_REAL(id);
 if(S.mu.met[stp.id]||!stp.q)return HERE_REAL(stp.id);
 var q=stp.q;PQ={id:stp.id,o:pqShuffle(q.slice(1)),bad:{}};
 sheet('<div id="pqbox"></div>');pqDraw(stp,q)};
function pqDraw(stp,q){var b=document.getElementById('pqbox');if(!b)return;
 b.innerHTML='<span class="lab">'+esc(pname(stp.id))+'</span><h2 class="disp" style="font-size:26px;margin:4px 0 12px">'+esc(q[0])+'</h2>'+PQ.o.map(function(x,i){return '<button class="qo'+(PQ.bad[i]?' dim':'')+'" data-act="pqPick" data-a="'+i+'"'+(PQ.bad[i]?' disabled':'')+'>'+esc(x.t)+'</button>'}).join('')+
 (stp.kid&&Object.keys(PQ.bad).length?'<p class="muted" style="margin:10px 0 0;font-size:15px"><b>Tipp:</b> '+esc(stp.kid)+'</p>':'')+(Object.keys(PQ.bad).length?'<p style="margin-top:8px;font-weight:700;color:var(--ac)">Fast! Schau noch einmal hin und probier eine andere Antwort.</p>':'')+'<button class="b" style="margin-top:12px" data-act="pqSkip">Später</button>'}
ACT.pqPick=function(i){if(!PQ)return;var x=PQ.o[+i],id=PQ.id;if(x.ok){PQ_FIRST=!Object.keys(PQ.bad).length;PQ=null;closeSheet();snd('ding');toast('Richtig!');setTimeout(function(){HERE_REAL(id)},250)}else{PQ.bad[i]=1;snd('soft');pqDraw(STOPID[id],STOPID[id].q)}};
ACT.pqSkip=function(){PQ=null;closeSheet()};
