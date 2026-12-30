
(function(){
var D={
@@INCLUDE:src/data/internships/vlsi.js@@@@INCLUDE:src/data/internships/embedded.js@@@@INCLUDE:src/data/internships/uav.js@@@@INCLUDE:src/data/internships/robotics.js@@@@INCLUDE:src/data/internships/ai.js@@@@INCLUDE:src/data/internships/wireless.js@@@@INCLUDE:src/data/internships/cad.js@@};

var MAP={vlsi:'vlsi',emb:'embedded',uav:'uav',rob:'robotics',cv:'ai',wl:'wireless',cad:'cad'};
var panel=document.querySelector('#internships .internship-panel');
if(!panel)return;
var extra=panel.nextElementSibling;
if(extra&&extra.classList.contains('dp-sec'))extra.remove();
var hub=document.createElement('div');hub.id='hub';
hub.innerHTML='<div id="hubRail" aria-label="Choose a programme"></div><div id="hubBody"></div>';
panel.parentNode.insertBefore(hub,panel);
var rail=hub.firstChild,body=hub.lastChild,cur;
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function list(a){return '<ul>'+a.map(function(x){return '<li>'+(x.push?'<b>'+x[0]+'</b>'+x[1]:x)+'</li>'}).join('')+'</ul>'}
function level(i){
  var l=D[cur].levels[i];
  body.querySelector('.hb-level').textContent=l[2];
  [].forEach.call(body.querySelectorAll('.hb-weeks button'),function(b,j){b.setAttribute('aria-pressed',i===j)});
}
function show(k){
  cur=k;var d=D[k],key=MAP[k];
  [].forEach.call(rail.children,function(b){b.setAttribute('aria-pressed',b.dataset.k===k)});
  body.innerHTML='<div class="hb-top"><div><h3>'+d.name+'</h3><p>'+d.desc+'</p><button type="button" class="btn-solid">Register for this programme</button></div><div class="hb-art">'+SCENES[key].svg('hub')+'</div></div>'+
   '<h4 class="hb-h">Your 16 weeks</h4><div class="hb-weeks">'+d.levels.map(function(l,i){return '<button type="button" data-i="'+i+'"><b>'+l[0]+'</b><span>'+l[1]+'</span></button>'}).join('')+'</div><p class="hb-level" aria-live="polite"></p>'+
   '<div class="hb-two"><div><h4 class="hb-h">What you leave with</h4>'+list(d.out)+'</div><div><h4 class="hb-h">Where these skills are used</h4>'+list(d.apps)+'</div></div>'+
   '<h4 class="hb-h">Your free toolkit</h4><div class="hb-tools">'+d.tools.map(function(t){return '<details><summary>'+t[0]+'</summary><p>'+t[1]+'</p><pre>'+esc(t[3])+'</pre><p>'+t[4]+'</p><a href="'+t[2]+'" target="_blank" rel="noopener">Official site</a></details>'}).join('')+'</div>';
  showLabelsStatic(body.querySelector('svg'));
  body.querySelector('.btn-solid').onclick=function(){openRegPopup(d.formVal||DOMAIN_DATA[key].formValue)};
  [].forEach.call(body.querySelectorAll('.hb-weeks button'),function(b){b.onclick=function(){level(+b.dataset.i)}});
  level(0);
}
Object.keys(D).forEach(function(k){
  var b=document.createElement('button');b.type='button';b.dataset.k=k;b.textContent=D[k].tab;
  b.onclick=function(){show(k);try{history.pushState(null,'','/internship-'+MAP[k]+'/');window.dispatchEvent(new Event('popstate'))}catch(e){}};
  rail.appendChild(b);
});
function route(){
  var key=location.pathname.replace(/^\/+|\/+$/g,''),h=key.slice(11),k=Object.keys(MAP).filter(function(x){return MAP[x]===h})[0];
  if(key.indexOf('internship-')!==0||!k)return;
  document.getElementById('internPage').hidden=true;
  document.getElementById('internships').hidden=false;
  show(k);
}
show('vlsi');route();addEventListener('reaper-route',route);
})();
