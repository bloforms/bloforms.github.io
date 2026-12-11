/* Class notes: the handwritten history notes (hist PDF) kept in the Aptitude Daily app's database.
   Itihasam reads them live with the admin's Aptitude login, so both apps always show the same notes. */
const CN_SB = 'https://rdtnikmsxyejimvudzvc.supabase.co', CN_K = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJkdG5pa21zeHllamltdnVkenZjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTM5MzU5NzUsImV4cCI6MjEwOTUxMTk3NX0.3vmEUx7f6XsXROfyIFcLr6zqO4jhd7dapenBy17BZXk';
var HNOTES = [];
let CN_BUSY = 0, CN_MSG = '';
function cnGet(k){ try{ return JSON.parse(localStorage.getItem(k)); }catch(e){ return null; } }
function cnPut(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); return true; }catch(e){ return false; } }
(function(){ const h = cnGet('ith_cn'); if(Array.isArray(h)) HNOTES = h; })();
async function cnCall(path, body){
 const r = await fetch(CN_SB + path, {method:'POST', headers:{'Content-Type':'application/json', apikey:CN_K, Authorization:'Bearer '+CN_K}, body:JSON.stringify(body)});
 let j = {}; try{ j = await r.json(); }catch(e){}
 if(!r.ok || j.err) throw new Error(j.err || 'net'); return j;
}
/* run the notes source in a separate sandboxed frame so it cannot touch this app's own variables */
function cnRead(src){
 return new Promise((ok, bad) => {
  const f = document.createElement('iframe'); f.style.display = 'none'; f.setAttribute('sandbox','allow-scripts');
  f.srcdoc = '<script>addEventListener("message",e=>{let r=null;try{r=JSON.stringify(new Function("window",e.data+"\\n;return typeof HNOTES!==\\"undefined\\"?HNOTES:null;")({}))}catch(x){}parent.postMessage({cn:1,r},"*")})<\/script>';
  const done = (v, err) => { removeEventListener('message', on); clearTimeout(tm); f.remove(); err ? bad(err) : ok(v); };
  const on = e => { if(e.source !== f.contentWindow || !e.data || !e.data.cn) return; done(e.data.r ? JSON.parse(e.data.r) : null); };
  const tm = setTimeout(() => done(null, new Error('read')), 30000);
  addEventListener('message', on);
  f.onload = () => f.contentWindow.postMessage(src, '*');
  document.body.appendChild(f);
 });
}
async function cnSync(){
 const s = cnGet('ith_cn_sess'); if(!s) return;
 CN_BUSY = 1; CN_MSG = '';
 try{
  const j = await cnCall('/functions/v1/apt-paper', {op:'src', m:s.m, t:s.t});
  const o = await cnRead(j.src);
  if(!Array.isArray(o) || !o.length) throw new Error('read');
  HNOTES = o; cnPut('ith_cn', o); cnPut('ith_cn_at', new Date().toISOString());
 }catch(e){
  CN_MSG = e.message === 'session' ? T('Your Aptitude login has expired. Please log in again.','మీ ఆప్టిట్యూడ్ లాగిన్ గడువు ముగిసింది. మళ్లీ లాగిన్ అవ్వండి.')
   : e.message === 'denied' ? T('Only the admin login can read the class notes.','క్లాస్ నోట్స్ అడ్మిన్ లాగిన్‌కు మాత్రమే.')
   : T('Could not update the notes now (no internet?). Showing the saved copy.','ఇప్పుడు నోట్స్ అప్‌డేట్ కాలేదు (ఇంటర్నెట్ లేదా?). దాచిన కాపీ చూపిస్తోంది.');
  if(e.message === 'session' || e.message === 'denied') localStorage.removeItem('ith_cn_sess');
 }
 CN_BUSY = 0; if(/^cnote/.test(R) || R.startsWith('ch:')) render();
}
async function cnLogin(){
 const m = ($('#cnM').value||'').trim(), p = $('#cnP').value||'';
 if(!/^[6-9]\d{9}$/.test(m)){ $('#cnE').textContent = T('Enter your 10-digit mobile number.','10 అంకెల మొబైల్ నంబర్ ఇవ్వండి.'); return; }
 $('#cnE').textContent = T('Logging in…','లాగిన్ అవుతోంది…');
 try{
  const r = await fetch(CN_SB + '/rest/v1/rpc/apt_login', {method:'POST', headers:{'Content-Type':'application/json', apikey:CN_K, Authorization:'Bearer '+CN_K}, body:JSON.stringify({p_mobile:m, p_pw:p})});
  const j = await r.json();
  if(!j || !j.ok){ $('#cnE').textContent = T('Login failed. Check the mobile number and password.','లాగిన్ కాలేదు. మొబైల్ నంబర్, పాస్‌వర్డ్ చూడండి.'); return; }
  cnPut('ith_cn_sess', {m, t:j.token}); CN_BUSY = 1; render(); await cnSync();
 }catch(e){ $('#cnE').textContent = T('No internet. Connect and try again.','ఇంటర్నెట్ లేదు. కనెక్ట్ అయి మళ్లీ ప్రయత్నించండి.'); }
}
const cnVis = () => HNOTES.filter(n => !n.hide);
function renderCNotes(){
 crumb(T('Class notes','క్లాస్ నోట్స్'));
 const sess = cnGet('ith_cn_sess'), at = cnGet('ith_cn_at');
 let h = '<div class="card"><h1>📖 '+T('Class notes (handwritten history notes)','క్లాస్ నోట్స్ (చేతిరాత చరిత్ర నోట్స్)')+'</h1><p class="muted">'+
  T('The same notes as the History notes in the Aptitude Daily app. Any change there shows here after "Update".','ఆప్టిట్యూడ్ డైలీ యాప్‌లోని చరిత్ర నోట్స్ ఇవే. అక్కడ మార్పు చేస్తే "అప్‌డేట్" నొక్కిన తర్వాత ఇక్కడ కనిపిస్తుంది.')+'</p>';
 if(!sess){
  h += '<p>'+T('Log in once with your Aptitude Daily admin login.','మీ ఆప్టిట్యూడ్ డైలీ అడ్మిన్ లాగిన్‌తో ఒక్కసారి లాగిన్ అవ్వండి.')+'</p>'+
   '<p><input id="cnM" inputmode="numeric" maxlength="10" placeholder="'+T('Mobile number','మొబైల్ నంబర్')+'" style="width:100%;padding:10px;margin-bottom:8px;border-radius:8px;border:1px solid #bbb"><input id="cnP" type="password" placeholder="'+T('Password','పాస్‌వర్డ్')+'" style="width:100%;padding:10px;border-radius:8px;border:1px solid #bbb"></p>'+
   '<div class="btns"><button class="btn" id="cnGo">'+T('Log in and load notes','లాగిన్ అయి నోట్స్ తెరవండి')+'</button></div><p class="muted" id="cnE"></p>';
 } else {
  h += '<div class="btns"><button class="btn alt" id="cnUp">🔄 '+(CN_BUSY ? T('Updating…','అప్‌డేట్ అవుతోంది…') : T('Update','అప్‌డేట్'))+'</button></div>'+
   (at ? '<p class="muted">'+T('Last updated: ','చివరి అప్‌డేట్: ')+esc(new Date(at).toLocaleString())+'</p>' : '');
 }
 if(CN_MSG) h += '<p class="muted">⚠️ '+esc(CN_MSG)+'</p>';
 h += '</div>';
 const V = cnVis(), k = LANG === 'te' ? 1 : 0;
 if(V.length) h += '<div class="card"><h2>'+V.length+' '+T('chapters','అధ్యాయాలు')+'</h2><div class="list">'+V.map((n,j) => '<button data-go="cnote:'+esc(n.k)+'"><b>'+(j+1)+'. '+esc(n.t[k])+'</b><br><span class="muted">'+(n.per ? esc(hnTxt(n.per)) : (n.p||[]).length+' '+T('points','అంశాలు'))+(n.map?' · 🗺️':'')+'</span></button>').join('')+'</div></div>';
 else if(sess && CN_BUSY) h += '<div class="card"><p>'+T('Loading notes…','నోట్స్ లోడ్ అవుతున్నాయి…')+'</p></div>';
 view(h);
 const g = $('#cnGo'); if(g) g.onclick = cnLogin;
 const u = $('#cnUp'); if(u) u.onclick = () => { if(!CN_BUSY){ cnSync(); render(); } };
}
function renderCNote(key){
 const all = HNOTES, n = all.find(x => x.k === key);
 if(!n) return go('cnotes');
 if(n.map && !window.HNG && !window._hngErr) return hnGeo(() => render());
 const k = LANG === 'te' ? 1 : 0, V = cnVis(), i = V.indexOf(n);
 crumb(T('Class notes','క్లాస్ నోట్స్')+' › '+n.t[k]);
 let h = '<div class="card"><span class="tag">📖 '+T('Class notes','క్లాస్ నోట్స్')+'</span><h1>'+esc(n.t[k])+'</h1></div>'+hnBody(n);
 h += '<div class="btns">'+(i > 0 ? '<button class="btn alt" data-go="cnote:'+esc(V[i-1].k)+'">← '+T('Previous','మునుపటి')+'</button>' : '')+
  '<button class="btn alt" data-go="cnotes">'+T('All class notes','అన్ని క్లాస్ నోట్స్')+'</button>'+
  (i >= 0 && i < V.length-1 ? '<button class="btn" data-go="cnote:'+esc(V[i+1].k)+'">'+T('Next','తర్వాతి')+' →</button>' : '')+'</div>';
 view(h);
}
/* class notes that belong to an Itihasam chapter (same chapter id) */
function cnFor(id){ return HNOTES.filter(n => n.c === id); }

/* ---- notes renderer, same as the Aptitude Daily app ---- */
function hnTable(t){const c=v=>esc(Array.isArray(v)?v[LANG==='te'?1:0]:v);
  return `<div class="card" style="padding:12px"><div style="font-weight:700;margin-bottom:8px">📋 ${c(t.t)}</div><div style="overflow-x:auto"><table style="border-collapse:collapse;width:100%;font-size:.84rem;line-height:1.45"><thead><tr>${t.h.map(x=>`<th style="text-align:left;padding:6px 8px;border:1px solid rgba(128,128,128,.35);background:rgba(120,150,220,.16)">${c(x)}</th>`).join('')}</tr></thead><tbody>${t.r.map((r,i)=>`<tr style="${i%2?'background:rgba(128,128,128,.07)':''}">${r.map(x=>`<td style="padding:6px 8px;border:1px solid rgba(128,128,128,.35);vertical-align:top">${c(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div>`}
const HN_SEC=[['src','📚 Sources','📚 ఆధారాలు'],['adm','🏛️ Administration','🏛️ పరిపాలన'],['pol','⚔️ Political history','⚔️ రాజకీయ చరిత్ర'],['eco','💰 Economy','💰 ఆర్థిక పరిస్థితులు'],['soc','👥 Society','👥 సామాజిక పరిస్థితులు'],['cul','🛕 Religion, art and literature','🛕 మతం, కళలు, సాహిత్యం'],['end','📉 How it ended','📉 పతనం ఎలా జరిగింది'],['next','➡️ Who came next','➡️ తరువాత ఎవరు']];
const hnV=()=>(typeof HNOTES==='undefined'?[]:HNOTES.filter(n=>!n.hide));
function hnTxt(x){const k=LANG==='te'?1:0;if(typeof x==='string'){const m=x.split('#'),n=(HNOTES||[]).find(y=>y.k===m[0]),v=n&&n.p&&n.p[+m[1]];return v?v[k]:''}return Array.isArray(x)?x[k]:String(x)}
const HN_IN=[[[74,37],[77,35.5],[79,34.5],[80,32.5],[81,30.5],[84,28.5],[88,27.5],[89,28],[92,27.8],[95,29],[97,28],[96,27],[95,25.5],[94,24],[93,22.5],[92.3,21],[91,22.5],[90,22],[89,21.8],[88,21.6],[87,21.4],[86.8,20.6],[86,19.9],[85,19.4],[84,18.3],[83,17.6],[82.2,16.7],[81.2,15.9],[80.3,15.5],[80.1,13.5],[80.3,13],[79.8,11.6],[79.9,10.3],[79.2,10.3],[78.2,9],[77.5,8.1],[77,8.3],[76.3,9.5],[75.8,11.3],[74.8,12.9],[74.2,14.8],[73.5,16],[73,18],[72.8,19.5],[72.6,21],[72.2,21.7],[72.6,22.2],[70.5,20.8],[69,22.4],[68.5,23.5],[67.5,24],[66.6,25.4],[64.5,25.2],[61.6,25.2],[62.5,27],[63.5,28.5],[66,29.5],[66.8,31.5],[69.3,31.9],[70.2,33.9],[71.2,34.8],[71.5,36.5]],[[79.9,9.8],[80.9,9.4],[81.8,7.5],[81.4,6.3],[80.2,6],[79.8,7.5]]],
HN_RV=[[[73.5,35.5],[72,33],[71,30],[68.8,27],[68.3,24.2]],[[79,30],[80.5,27],[82,25.5],[84,25.5],[87,25],[88.5,22.5]],[[73.7,20],[77,19],[80,18.5],[81.8,16.7]],[[73.6,18],[76,16.5],[78.3,16.2],[80.5,16.3],[81,15.8]],[[81.5,22.7],[77.5,22.4],[73,21.7]],[[77.5,30.5],[78.5,27.5],[80.5,26],[82,25.5]],[[76,12.5],[78,11.5],[79.8,11]]];
function hnGeo(cb){if(window.HNG||window._hngErr)return cb();const s=document.createElement('script');s.src='https://aptitude25.github.io/hnmap.js?v=1';s.onload=s.onerror=()=>{if(!window.HNG)window._hngErr=1;cb()};document.head.appendChild(s)}
function hnPts(m,X,Y,col,fs){fs=fs||9;return (m.pts||[]).map(p=>{const x=+X(p[2]),y=+Y(p[1]),r=p[4]==='l';return `<circle cx="${x}" cy="${y}" r="3.2" fill="${col[p[3]]||'#c62828'}" stroke="#fff" stroke-width=".8"/><text x="${r?x-5:x+5}" y="${y+3}" font-size="${fs}" font-weight="600" text-anchor="${r?'end':'start'}" fill="#222" style="paint-order:stroke;stroke:#fff;stroke-width:2.5px">${esc(hnTxt(p[0]))}</text>`}).join('')}
function hnLab(a,X,Y,o){const k=LANG==='te'?1:0;return a.map(l=>`<text x="${X(l[2])}" y="${Y(l[3])}" font-size="${o.fs}" text-anchor="middle" fill="${o.c}" font-style="${o.it?'italic':'normal'}" letter-spacing="${o.ls||0}" style="paint-order:stroke;stroke:rgba(255,255,255,.7);stroke-width:1.6px">${esc(l[k])}</text>`).join('')}
function hnMapAP(m,col){const G=HNG;let x0=76.3,x1=84.9,y0=12.3,y1=20.1;(m.pts||[]).forEach(p=>{x0=Math.min(x0,p[2]-.4);x1=Math.max(x1,p[2]+.4);y0=Math.min(y0,p[1]-.3);y1=Math.max(y1,p[1]+.3)});
  const s=Math.min(380/(x1-x0),420/(y1-y0)),W=Math.round((x1-x0)*s),H=Math.round((y1-y0)*s),X=l=>((l-x0)*s).toFixed(1),Y=a=>((y1-a)*s).toFixed(1);
  const pt=r=>{let o=[];for(let i=0;i<r.length;i+=2)o.push(X(r[i]/100)+','+Y(r[i+1]/100));return o.join(' ')};
  return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;background:rgba(100,160,220,.13);border-radius:10px">`
   +G.apn.map(r=>`<polygon points="${pt(r)}" fill="#eee8da" stroke="#b5a68a" stroke-width=".7"/>`).join('')
   +G.apd.map(r=>`<polygon points="${pt(r)}" fill="none" stroke="#6d5330" stroke-width="2.2"/>`).join('')
   +G.apd.map(r=>`<polygon points="${pt(r)}" fill="#f3e2b8" stroke="#9c7c4c" stroke-width=".6"/>`).join('')
   +G.split.map(r=>`<polyline points="${pt(r)}" fill="none" stroke="#9c7c4c" stroke-width=".6"/>`).join('')
   +G.ra.map(r=>`<polyline points="${pt(r)}" fill="none" stroke="#4a90c8" stroke-width="1" opacity=".8"/>`).join('')+hnLab(G.ral,X,Y,{fs:7,c:'#2f6fa3',it:1})
   +hnLab(G.nl,X,Y,{fs:8,c:'#8a7a60',ls:.6})+hnLab(G.dl,X,Y,{fs:6.6,c:'#7a5f38',it:1})+hnPts(m,X,Y,col,8.3)+`</svg>`}
function hnZset(v,z,fx,fy){z=Math.max(1,Math.min(8,z));const W=v.scrollWidth,H=v.scrollHeight,cx=(v.scrollLeft+fx)/W,cy=(v.scrollTop+fy)/H;v.dataset.z=z;v.firstElementChild.style.width=(z*100)+'%';v.scrollLeft=cx*v.scrollWidth-fx;v.scrollTop=cy*v.scrollHeight-fy}
function hnZ(b,f){const v=b.classList&&b.classList.contains('hnzv')?b:b.closest('.hnz').querySelector('.hnzv');hnZset(v,f?(+v.dataset.z||1)*f:1,v.clientWidth/2,v.clientHeight/2)}
function hnTd(e){const a=e.touches[0],b=e.touches[1];return [Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY),(a.clientX+b.clientX)/2,(a.clientY+b.clientY)/2]}
function hnTS(e,v){if(e.touches.length===2){const[d,x,y]=hnTd(e),r=v.getBoundingClientRect();v._p={d,z:+v.dataset.z||1,fx:x-r.left,fy:y-r.top}}}
function hnTM(e,v){if(e.touches.length===2&&v._p){e.preventDefault();const[d]=hnTd(e);hnZset(v,v._p.z*d/v._p.d,v._p.fx,v._p.fy);v._p.z=+v.dataset.z;v._p.d=d}}
function hnTE(e,v){if(e.touches.length<2)v._p=null}
function hnMap(m,ap){const W=380,X=l=>((l-60)*10).toFixed(1),Y=a=>((38-a)*10).toFixed(1),pl=a=>a.map(q=>X(q[0])+','+Y(q[1])).join(' ');
  const col={c:'#c62828',s:'#1565c0',t:'#2e7d32',b:'#6a1b9a'},G=window.HNG,isAP=ap&&G;
  const svg=isAP?hnMapAP(m,col):`<svg viewBox="0 0 ${W} 330" style="width:100%;height:auto;background:rgba(100,160,220,.10);border-radius:10px">${G?G.co.map(r=>`<polygon points="${r}" fill="#e6e3dc" stroke="#bdb4a2" stroke-width=".5"/>`).join('')+hnLab(G.cl,X,Y,{fs:7,c:'#9a917f',ls:.5})+G.in.map(a=>a.slice(1).map(r=>`<polygon points="${r}" fill="rgba(240,220,170,.6)" stroke="#a0855a" stroke-width=".55"/>`).join('')).join('')+hnLab(G.lab,X,Y,{fs:6.3,c:'rgba(110,85,50,.75)',it:1}):HN_IN.map(a=>`<polygon points="${pl(a)}" fill="rgba(240,220,170,.55)" stroke="#8d6e3f" stroke-width="1.2"/>`).join('')}${G?G.ri.map(r=>`<polyline points="${r}" fill="none" stroke="#4a90c8" stroke-width=".9" opacity=".8"/>`).join('')+hnLab(G.rl,X,Y,{fs:6.3,c:'#2f6fa3',it:1}):HN_RV.map(a=>`<polyline points="${pl(a)}" fill="none" stroke="#4a90c8" stroke-width="1.1" opacity=".75"/>`).join('')}${hnPts(m,X,Y,col)}</svg>`;
  return `<div class="card" style="padding:10px"><div style="font-weight:700;margin-bottom:6px">🗺️ ${hnTxt(m.t||['Map','పటం'])}</div><div class="hnz" style="position:relative"><div class="hnzv" style="overflow:auto;border-radius:10px;touch-action:pan-x pan-y;-webkit-overflow-scrolling:touch" ontouchstart="hnTS(event,this)" ontouchmove="hnTM(event,this)" ontouchend="hnTE(event,this)" ondblclick="hnZ(this,2)">${svg}</div><div style="position:absolute;right:6px;top:6px;display:flex;flex-direction:column;gap:5px"><button style="width:34px;height:34px;border-radius:8px;border:1px solid #c9b48a;background:rgba(255,255,255,.92);font-size:20px;font-weight:700;line-height:1;color:#5a4426;padding:0" onclick="hnZ(this,1.5)" aria-label="Zoom in">+</button><button style="width:34px;height:34px;border-radius:8px;border:1px solid #c9b48a;background:rgba(255,255,255,.92);font-size:20px;font-weight:700;line-height:1;color:#5a4426;padding:0" onclick="hnZ(this,1/1.5)" aria-label="Zoom out">−</button><button style="width:34px;height:34px;border-radius:8px;border:1px solid #c9b48a;background:rgba(255,255,255,.92);font-size:20px;font-weight:700;line-height:1;color:#5a4426;padding:0" style="font-size:15px" onclick="hnZ(this,0)" aria-label="Reset">⟲</button></div></div><div class="xs mut" style="margin-top:4px">${L('Use + / − or pinch with two fingers to zoom; drag to move.','జూమ్ చేయడానికి + / − లేదా రెండు వేళ్లతో పించ్ చేయండి; కదపడానికి లాగండి.')}</div>${m.lg?`<div class="xs mut" style="margin-top:6px;line-height:1.6">${m.lg.map(g=>`<span style="white-space:nowrap;margin-right:10px"><span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:${col[g[0]]};margin-right:4px"></span>${esc(hnTxt(g[1]))}</span>`).join('')}</div>`:''}<div class="xs mut">${isAP?L('Ancient places shown on today\'s Andhra Pradesh district map (28 districts, from 31 Dec 2025). Polavaram and Markapuram lines are approximate.','ప్రాచీన ప్రదేశాలు నేటి ఆంధ్రప్రదేశ్ జిల్లాల పటంపై (28 జిల్లాలు, 31 డిసెంబర్ 2025 నుండి). పోలవరం, మార్కాపురం సరిహద్దులు సుమారుగా.'):G?L('Ancient places shown on today\'s map of India and its states, with neighbouring countries and main rivers.','ప్రాచీన ప్రదేశాలు నేటి భారత రాష్ట్రాల పటంపై – పొరుగు దేశాలు, ముఖ్య నదులతో.'):L('Sketch map, not to scale. Rivers: Indus, Ganga, Yamuna, Narmada, Godavari, Krishna, Kaveri.','రేఖా చిత్రం, స్కేలు ప్రకారం కాదు. నదులు: సింధు, గంగ, యమున, నర్మద, గోదావరి, కృష్ణ, కావేరి.')}</div></div>`}
function hnBody(n){const k=LANG==='te'?1:0;let h='';
  if(n.per)h+=`<div class="card" style="padding:12px;text-align:center"><div style="font-size:1.25rem;font-weight:800">⏳ ${esc(hnTxt(n.per))}</div>${n.sum?`<div class="sm mut" style="margin-top:6px">${esc(hnTxt(n.sum))}</div>`:''}</div>`;
  if(n.map)h+=hnMap(n.map,/^per-(andhra|ap)/.test(n.k||''));
  if(n.reg)h+=hnTable({t:['Who ruled where in this period','ఈ కాలంలో ఎక్కడ ఎవరు పాలించారు'],h:[['Region','ప్రాంతం'],['Rulers / cultures','పాలకులు / సంస్కృతులు'],['Dates','కాలం']],r:n.reg});
  if(n.sec)HN_SEC.forEach(([s,e,t])=>{const a=n.sec[s];if(a&&a.length)h+=`<div class="card"><div style="font-weight:700;margin-bottom:6px">${k?t:e}</div><ul style="margin:0;padding-left:20px;line-height:1.65">${a.map(x=>`<li style="margin-bottom:6px">${esc(hnTxt(x))}</li>`).join('')}</ul></div>`});
  if(n.p&&n.p.length&&!n.sec)h+=`<div class="card"><ol style="margin:0;padding-left:20px;line-height:1.65">${n.p.map(x=>`<li style="margin-bottom:8px">${esc(x[k])}</li>`).join('')}</ol></div>`;
  const tbs=(n.tb||[]).concat(...(n.tbk||[]).map(q=>{const m=(HNOTES||[]).find(y=>y.k===q);return m&&m.tb||[]}));
  return h+tbs.map(hnTable).join('')}
