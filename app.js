(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const h = window.Art.esc;
  const sections = [
    ['scope','测试范围','layers',['unit','integration','system','e2e']],
    ['execution','执行方式与目的','sliders',['manual','automated','continuous','functional','nonfunctional']],
    ['code','集成与代码路径','branch',['incremental','nonincremental','smoke','sanity','data-flow','control-flow','statement-coverage','branch-coverage']],
    ['methods','找问题的方法','search',['black-box','exploratory','monkey']],
    ['acceptance','验收与试用','ticket',['uat','alpha','beta','oat']],
    ['performance','性能与负载','chart',['performance','load','stress','spike','endurance','scalability']],
    ['security','安全与权限','shield',['security','vulnerability','penetration','configuration']],
    ['experience','体验与兼容','screen',['usability','compatibility','cross-browser']],
    ['practice','实战概念','flask',['oracle','contract','precondition','postcondition','invariant','property','enumeration','random','stateful','model','idempotent','example','fault']]
  ];
  const glyph = {
    layers:'<path d="m3 8 9-5 9 5-9 5zM4 12l8 5 8-5M4 16l8 5 8-5"/>',
    sliders:'<path d="M3 7h7m5 0h6M3 17h4m5 0h9"/><circle cx="12" cy="7" r="2.5"/><circle cx="9" cy="17" r="2.5"/>',
    branch:'<circle cx="6" cy="5" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="6" cy="19" r="2.5"/><path d="M6 8v8m1-3c7 0 11-1 11-5"/>',
    search:'<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/>',
    ticket:'<path d="M3 6h18v4a2 2 0 0 0 0 4v4H3v-4a2 2 0 0 0 0-4zM15 6v2m0 3v2m0 3v2"/>',
    chart:'<path d="M3 3v17h18M6 15l5-5 3 3 6-8"/>',
    shield:'<path d="M12 2 20 5v6c0 6-4 9-8 11-4-2-8-5-8-11V5z"/><path d="m8 12 3 3 5-6"/>',
    screen:'<rect x="2" y="4" width="20" height="14" rx="2"/><path d="M8 21h8m-4-3v3"/>',
    flask:'<path d="M9 3h6m-5 0v6l-6 9a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3l-6-9V3M7 15h10"/>',
    book:'<path d="M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1zm0 0v14"/>',
    next:'<path d="m9 5 7 7-7 7"/>',prev:'<path d="m15 5-7 7 7 7"/>',
    menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',close:'<path d="m5 5 14 14m0-14L5 19"/>',
    film:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M6 4v16m12-16v16M2 9h4m-4 6h4m12-6h4m-4 6h4"/>',
    play:'<path fill="currentColor" stroke="none" d="M7 4.8c0-.8.7-1.2 1.4-.8l12 7.2c.7.4.7 1.2 0 1.6L8.4 20c-.7.4-1.4 0-1.4-.8z"/>',
    pause:'<path fill="currentColor" stroke="none" d="M5 4h5v16H5zm9 0h5v16h-5z"/>',
    stepPrev:'<path d="M5 5v14m13-14-9 7 9 7z"/>',stepNext:'<path d="M19 5v14M6 5l9 7-9 7z"/>',
    replay:'<path d="M3 10a9 9 0 1 1 1 8M3 3v7h7"/>',
    expand:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',
    arrow:'<path d="M3 12h17m-6-6 6 6-6 6"/>'
  };
  function uicon(type, cls='ui-icon'){
    return '<svg class="'+cls+'" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+glyph[type]+'</svg>';
  }
  const lookup = new Map(window.LESSONS.map(l=>[l.id,l]));
  const lessons = sections.flatMap(section=>section[3].map(id=>lookup.get(id)));
  const secOf=id=>sections.find(group=>group[3].includes(id));
  const num=n=>String(n).padStart(2,'0');
  const sectionByKey=k=>sections.find(s=>s[0]===k);
  const link=id=>'#/lesson/'+id;
  const aliases={uat:'UAT',oat:'OAT',e2e:'E2E',property:'PBT 基于属性',oracle:'oracle 测试预言',endurance:'soak 浸泡',sanity:'局部健全性检查',idempotent:'idempotency 幂等',example:'example based 基于示例',monkey:'随机点按'};
  const openSections = new Set(['scope']);
  const D=4000;
  let lesson=lessons[0],view='lesson',elapsed=0,playing=false,preview=true,speed=1,raf=0,last=0,lastPaint=0,lastStep=-1,filter='all',lastHash='';
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  try{const s=Number(localStorage.getItem('testing-atlas.speed'));if([.75,1,1.5,2].includes(s))speed=s;}catch{}
  $('brand-mark').innerHTML='<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="1" y="1" width="38" height="38" rx="10" fill="#174b3e"/><path d="M6 11h28v6a3 3 0 0 0 0 6v6H6v-6a3 3 0 0 0 0-6z" fill="#f3ca6c"/><path d="m16 15 9 5-9 5z" fill="#174b3e"/></svg>';
  document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=uicon(el.dataset.icon));
  $('menu-button').innerHTML=uicon('menu'); $('close-menu').innerHTML=uicon('close');
  if(!navigator.platform?.includes('Mac'))$('search-key').textContent='Ctrl K';
  const catalog=$('catalog'),main=$('content');
  if(lessons.some(l=>!l || !l.steps?.length || !l.draw)){
    main.textContent='课程文件未完整载入。请将 index.html 与同目录的脚本、样式和 lessons 文件夹放在一起后重新打开。';
    return;
  }
  $('total-count').textContent=lessons.length+' 个术语';
  function renderCatalog(){
    catalog.innerHTML=sections.map(([key,name,ic,ids])=>{
      const expanded=openSections.has(key);
      return '<button class="group-button" data-group="'+key+'" aria-expanded="'+expanded+'" aria-controls="list-'+key+'">'+uicon(ic)+'<span>'+name+'</span><small>'+num(ids.length)+'</small>'+uicon('next','chev')+'</button><div class="lesson-list" id="list-'+key+'" '+(expanded?'':'hidden')+'>'+ids.map(id=>{
        const l=lookup.get(id);return '<a class="lesson-link" href="'+link(id)+'" '+(view==='lesson'&&lesson.id===id?'aria-current="page"':'')+'><small>'+num(lessons.indexOf(l)+1)+'</small>'+h(l.name)+'</a>';}).join('')+'</div>';
    }).join('');
  }
  catalog.addEventListener('click',e=>{
    const btn=e.target.closest('[data-group]');
    if(btn){const key=btn.dataset.group,expanded=!openSections.has(key);if(expanded)openSections.add(key);else openSections.delete(key);btn.setAttribute('aria-expanded',expanded);$('list-'+key).hidden=!expanded;}
    if(e.target.closest('a'))toggleMenu(false);
  });
  function toggleMenu(open){
    if(open)stop();
    document.body.classList.toggle('menu-open',open);
    document.querySelector('.mast').inert=open;main.inert=open;
    if(open){$('sidebar').setAttribute('role','dialog');$('sidebar').setAttribute('aria-modal','true');}
    else{$('sidebar').removeAttribute('role');$('sidebar').removeAttribute('aria-modal');}
    $('scrim').hidden=!open;$('menu-button').setAttribute('aria-expanded',open);
    if(open)$('close-menu').focus();
  }
  $('menu-button').onclick=()=>toggleMenu(true);$('close-menu').onclick=()=>{toggleMenu(false);$('menu-button').focus();};$('scrim').onclick=$('close-menu').onclick;
  window.matchMedia('(min-width:961px)').addEventListener('change',e=>{if(e.matches)toggleMenu(false);});
  function viewTabs(){
    [['learn-tab','lesson'],['index-tab','index']].forEach(([id,v])=>{if(v===view)$(id).setAttribute('aria-current','page');else $(id).removeAttribute('aria-current');});
    $('learn-tab').href=link(lesson.id);
  }
  function jumpButton(l,icon,desc){
    return l?'<a class="icon-btn" href="'+link(l.id)+'" title="'+desc+' · '+h(l.name)+'" aria-label="'+desc+'：'+h(l.name)+'">'+uicon(icon)+'</a>':'<button class="icon-btn" aria-label="'+desc+'" disabled>'+uicon(icon)+'</button>';
  }
  function lessonPage(){
    const n=lessons.indexOf(lesson),sec=secOf(lesson.id);
    main.innerHTML='<div class="context-line"><a href="#/index">动画图鉴</a><span class="slash">/</span><b>'+sec[1]+'</b><div class="head-actions"><span class="count">'+num(n+1)+' / '+lessons.length+'</span>'+jumpButton(lessons[n-1],'prev','上个术语')+jumpButton(lessons[n+1],'next','下个术语')+'</div></div>'+
      '<div class="title-line"><h1>'+h(lesson.name)+'</h1><span class="en-name" lang="en">'+h(lesson.en)+'</span></div><p class="lede">'+h(lesson.def)+'</p>'+
      '<section class="player" aria-label="动画播放器"><div class="scene-meta"><span class="section-label">'+uicon('film')+'动画演示</span><div class="scene-right"><span class="frame-counter" id="frame-label"></span><button id="expand" class="icon-btn" aria-label="放大演示" title="放大演示">'+uicon('expand')+'</button></div></div>'+
      '<div class="scene-window"><svg id="scene" viewBox="0 0 720 300" role="img"></svg></div>'+
      '<div class="transport"><div class="controls"><button id="prev-step" class="action" aria-label="上一步" title="上一步（←）">'+uicon('stepPrev')+'</button><button id="play" class="action" aria-label="播放动画" title="播放 / 暂停（空格）"></button><button id="next-step" class="action" aria-label="下一步" title="下一步（→）">'+uicon('stepNext')+'</button></div><input type="range" id="seek" min="0" max="'+total()+'" step="10" value="0" aria-label="动画时间轴"><output class="timecode" id="time"></output><select id="rate" aria-label="播放速度"><option value=".75">0.75×</option><option value="1">1×</option><option value="1.5">1.5×</option><option value="2">2×</option></select><button id="replay" class="action" aria-label="从头重播" title="从头重播">'+uicon('replay')+'</button></div></section>'+
      '<section class="lesson-notes" aria-labelledby="notes-h"><div class="notes-title"><h2 id="notes-h">分步讲解</h2><span>← / → 切换步骤</span></div><div class="steps">'+lesson.steps.map((s,i)=>'<button class="step" data-step="'+i+'"><span>'+num(i+1)+'</span>'+h(s[0])+'</button>').join('')+'</div><div class="explanation" aria-live="polite"><span class="step-no" id="step-no"></span><div><h3 id="step-title"></h3><p id="step-copy"></p></div></div></section>'+
      '<nav class="footer-nav" aria-label="课程导航"><a class="catalog-inline" href="#/index">'+uicon('book')+'全部术语</a>'+(lessons[n+1]?'<a href="'+link(lessons[n+1].id)+'">下个术语 · '+h(lessons[n+1].name)+uicon('arrow')+'</a>':'<a href="'+link(lessons[0].id)+'">回到第一课'+uicon('arrow')+'</a>')+'</nav>';
    $('rate').value=String(speed);if(speed===.75)$('rate').value='.75';
    $('play').onclick=togglePlay;$('replay').onclick=()=>{stop();elapsed=0;preview=false;start();};
    $('prev-step').onclick=()=>jump(stepIndex()-1);$('next-step').onclick=()=>jump(stepIndex()+1);
    main.querySelector('.steps').onclick=e=>{const btn=e.target.closest('[data-step]');if(btn)jump(+btn.dataset.step);};
    $('seek').oninput=e=>{stop();elapsed=Number(e.target.value);preview=false;syncPlay();paint();};
    $('rate').onchange=e=>{speed=Number(e.target.value);last=performance.now();try{localStorage.setItem('testing-atlas.speed',String(speed));}catch{}};
    $('expand').onclick=openLarge;
    lastStep=-1;paint();
  }
  function total(){return lesson.steps.length*D;}
  function stepIndex(){return Math.max(0,Math.min(lesson.steps.length-1,Math.floor(elapsed/D)));}
  function fmt(x){return '0:'+num(Math.floor(x/1000));}
  function stop(){playing=false;if(raf)cancelAnimationFrame(raf);raf=0;if($('play'))syncPlay();}
  function syncPlay(){
    const name=playing?'暂停动画':elapsed>=total()?'重新播放':'播放动画';
    const symbol=uicon(playing?'pause':elapsed>=total()?'replay':'play');
    for(const id of ['play','large-play']){
      const button=$(id);if(!button)continue;
      button.innerHTML=symbol;button.setAttribute('aria-label',name);
    }
  }
  function start(){if(playing||view!=='lesson')return;if(elapsed>=total())elapsed=0;playing=true;preview=false;last=performance.now();lastPaint=0;syncPlay();paint();raf=requestAnimationFrame(tick);}
  function togglePlay(){if(playing)stop();else start();}
  function tick(now){
    if(!playing)return;elapsed=Math.min(total(),elapsed+Math.max(0,now-last)*speed);last=Math.max(last,now);
    if(now-lastPaint>=1000/25||elapsed===total()){paint();lastPaint=now;}
    if(elapsed===total()){stop();return;}raf=requestAnimationFrame(tick);
  }
  function jump(i){
    if(i<0||i>=lesson.steps.length)return;
    stop();elapsed=i*D;preview=true;syncPlay();paint();
  }
  function paint(){
    if(view!=='lesson')return;
    const i=stepIndex(),s=lesson.steps[i];
    const fraction=(elapsed-i*D)/D;
    const t=preview||reduced.matches?1:Math.min(1,fraction/.82);
    const svg=$('scene');svg.innerHTML=lesson.draw(i,t);
    if(i!==lastStep){svg.setAttribute('aria-label',lesson.name+'，'+s[0]+'。'+s[1]);$('step-title').textContent=s[0];$('step-copy').textContent=s[1];$('step-no').textContent=num(i+1);$('frame-label').textContent='第 '+(i+1)+' / '+lesson.steps.length+' 幕';
      main.querySelectorAll('.step').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));$('prev-step').disabled=i===0;$('next-step').disabled=i===lesson.steps.length-1;lastStep=i;}
    $('time').textContent=fmt(elapsed)+' / '+fmt(total());$('seek').value=elapsed;$('seek').style.setProperty('--progress',(100*elapsed/total())+'%');$('seek').setAttribute('aria-valuetext',fmt(elapsed));
    syncPlayIfNeeded();
    if($('large-dialog').open){$('large-scene').innerHTML=svg.innerHTML;$('large-desc').textContent=(i+1)+' / '+lesson.steps.length+'　'+s[0]+'　'+s[1];$('large-prev').disabled=i===0;$('large-next').disabled=i===lesson.steps.length-1;}
  }
  function syncPlayIfNeeded(){if(!$('play').firstChild||(!playing&&elapsed>=total()))syncPlay();}
  function route(){
    stop();toggleMenu(false);
    document.querySelectorAll('dialog[open]').forEach(d=>d.close());
    const hash=location.hash,previous=lastHash;lastHash=hash;
    const id=hash.match(/^#\/lesson\/([\w-]+)$/)?.[1];
    if(hash==='#/index'){view='index';indexPage();document.title='术语索引 · 测试放映室';}
    else{view='lesson';lesson=lookup.get(id)||lessons[0];openSections.add(secOf(lesson.id)[0]);elapsed=0;preview=true;document.title=lesson.name+' · 测试放映室';lessonPage();}
    renderCatalog();viewTabs();window.scrollTo(0,0);
    if(previous&&previous!==hash)main.focus({preventScroll:true});
  }
  function indexPage(){
    main.innerHTML='<div class="index-head"><h1>术语索引</h1><p>37 个分类术语与 13 个实战概念，点开即可观看分步动画。</p></div><div class="filters" aria-label="筛选类别">'+[['all','全部'],...sections].map(([id,name])=>'<button class="filter" aria-pressed="'+(filter===id)+'" data-filter="'+id+'">'+name+'</button>').join('')+'</div><div class="directory">'+sections.filter(s=>filter==='all'||s[0]===filter).map(s=>'<section><h2>'+s[1]+'</h2>'+s[3].map(id=>{const l=lookup.get(id);return '<a href="'+link(id)+'"><div><strong>'+h(l.name)+'</strong><small lang="en">'+h(l.en)+'</small></div><p>'+h(l.def)+'</p>'+uicon('next')+'</a>';}).join('')+'</section>').join('')+'</div>';
    main.querySelector('.filters').onclick=e=>{const b=e.target.closest('[data-filter]');if(b){filter=b.dataset.filter;indexPage();main.querySelector('[data-filter="'+filter+'"]').focus({preventScroll:true});}};
  }
  function normalize(value){return value.toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');}
  function results(q){
    const v=normalize(q);
    const found=lessons.filter(l=>[l.name,l.en,aliases[l.id]||'',sectionByKey(l.group)?.[1]||''].some(k=>normalize(k).includes(v)));
    $('matches').innerHTML=found.length?found.map(l=>'<a class="result" href="'+link(l.id)+'"><strong>'+h(l.name)+'</strong><small>'+h(l.en)+'</small></a>').join(''):'<p class="notice">没有找到相关术语。试试中文名称、英文名称或 E2E。</p>';
  }
  function openSearch(){toggleMenu(false);stop();$('query').value='';results('');$('search-dialog').showModal();$('query').focus();}
  $('search-trigger').onclick=openSearch;$('query').oninput=e=>results(e.target.value);
  $('matches').onclick=e=>{if(e.target.closest('a'))$('search-dialog').close();};
  $('query').onkeydown=e=>{if(e.isComposing||e.keyCode===229)return;if(e.key==='Enter'){e.preventDefault();$('matches').querySelector('a')?.click();}else if(e.key==='ArrowDown'){e.preventDefault();$('matches').querySelector('a')?.focus();}};
  $('matches').onkeydown=e=>{const ls=[...$('matches').querySelectorAll('a')],i=ls.indexOf(e.target);if(e.key==='ArrowDown'){e.preventDefault();ls[Math.min(i+1,ls.length-1)]?.focus();}if(e.key==='ArrowUp'){e.preventDefault();(ls[i-1]||$('query')).focus();}};
  $('sources').onclick=()=>{toggleMenu(false);stop();$('sources-dialog').showModal();};
  document.body.insertAdjacentHTML('beforeend','<dialog id="large-dialog" aria-label="放大演示"><div class="source-title"><strong id="large-title"></strong><form method="dialog"><button class="icon-btn" aria-label="关闭放大演示">'+uicon('close')+'</button></form></div><div id="large-pan" class="scene-window" tabindex="0" aria-label="演示画布，可横向滚动"><svg id="large-scene" viewBox="0 0 720 300" role="img" aria-label="当前步骤图示"></svg></div><div class="large-foot"><button id="large-play" class="icon-btn" aria-label="播放动画"></button><button id="large-prev" class="icon-btn" aria-label="放大演示上一步">'+uicon('prev')+'</button><p id="large-desc"></p><button id="large-next" class="icon-btn" aria-label="放大演示下一步">'+uicon('next')+'</button></div></dialog>');
  function openLarge(){stop();$('large-title').textContent=lesson.name;$('large-dialog').showModal();paint();}
  $('large-play').onclick=togglePlay;
  $('large-dialog').addEventListener('close',()=>{if($('play'))stop();});
  $('large-prev').onclick=()=>jump(stepIndex()-1);$('large-next').onclick=()=>jump(stepIndex()+1);
  document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target!==d)return;const b=d.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)d.close();}));
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  document.addEventListener('keydown',e=>{
    if(document.body.classList.contains('menu-open')){
      if(e.key==='Escape'){e.preventDefault();$('close-menu').click();}
      if(e.key==='Tab'){const items=[...$('sidebar').querySelectorAll('button,a')].filter(el=>el.offsetParent);if(e.shiftKey&&document.activeElement===items[0]){e.preventDefault();items.at(-1).focus();}else if(!e.shiftKey&&document.activeElement===items.at(-1)){e.preventDefault();items[0].focus();}}
      return;
    }
    if(document.querySelector('dialog[open]'))return;
    if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openSearch();return;}
    if(e.altKey||e.ctrlKey||e.metaKey||e.target.closest('input,select,textarea,[contenteditable]'))return;
    if(e.key==='/'){e.preventDefault();openSearch();return;}if(view!=='lesson')return;
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();jump(stepIndex()+(e.key==='ArrowRight'?1:-1));}
    if(e.code==='Space'&&!e.target.closest('a,button')){e.preventDefault();togglePlay();}
  });
  reduced.addEventListener('change',()=>{if(view==='lesson')paint();});
  window.addEventListener('hashchange',route);
  document.querySelector('.skip').onclick=e=>{e.preventDefault();main.focus();};
  route();
})();
