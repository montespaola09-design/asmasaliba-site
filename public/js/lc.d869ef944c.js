(function(){
  function lcMbaInit(){
    var c=document.querySelector('[data-lc-car]'); if(!c||c.__lc) return; c.__lc=1;
    var t=c.querySelector('.lc-mba-track'), s=[].slice.call(t.querySelectorAll('.nm-mba-areas > li')),
        dots=[].slice.call(c.querySelectorAll('.lc-mba-dot')), i=0, paused=false, seen=false, scTimer=null,
        rm=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function restartBar(){c.classList.remove('lc-run'); void c.offsetWidth; if(!rm&&seen) c.classList.add('lc-run');}
    function set(n,scroll){
      i=(n+s.length)%s.length;
      s.forEach(function(el,k){el.classList.toggle('is-active',k===i); el.setAttribute('aria-hidden',k===i?'false':'true');});
      dots.forEach(function(d,k){d.setAttribute('aria-current',k===i?'true':'false');});
      if(scroll) t.scrollTo({left:s[i].offsetLeft-s[0].offsetLeft,behavior:rm?'auto':'smooth'});
      restartBar();
    }
    c.querySelector('[data-lc-prev]').addEventListener('click',function(){set(i-1,true);});
    c.querySelector('[data-lc-next]').addEventListener('click',function(){set(i+1,true);});
    dots.forEach(function(d,k){d.addEventListener('click',function(){set(k,true);});});
    t.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){e.preventDefault();set(i+1,true);} if(e.key==='ArrowLeft'){e.preventDefault();set(i-1,true);}});
    t.addEventListener('scroll',function(){clearTimeout(scTimer); scTimer=setTimeout(function(){
      var x=t.scrollLeft, best=0, bd=1e9; s.forEach(function(el,k){var d=Math.abs(el.offsetLeft-s[0].offsetLeft-x); if(d<bd){bd=d;best=k;}});
      if(best!==i) set(best,false);},120);},{passive:true});
    function pause(v){paused=v; c.classList.toggle('is-paused',v);}
    c.addEventListener('mouseenter',function(){pause(true);}); c.addEventListener('mouseleave',function(){pause(false);});
    c.addEventListener('focusin',function(){pause(true);}); c.addEventListener('focusout',function(){pause(false);});
    c.addEventListener('touchstart',function(){pause(true);},{passive:true});
    if('IntersectionObserver' in window){
      new IntersectionObserver(function(es){es.forEach(function(e){ if(e.isIntersecting&&!seen){seen=true; restartBar();} });},{threshold:.35}).observe(c);
      var p=document.querySelector('.nm-mba-path');
      if(p) new IntersectionObserver(function(es,o){es.forEach(function(e){if(e.isIntersecting){p.classList.add('is-in'); o.disconnect();}});},{threshold:.4}).observe(p);
    } else { seen=true; var p2=document.querySelector('.nm-mba-path'); if(p2) p2.classList.add('is-in'); }
    if(!rm) setInterval(function(){ if(!paused&&seen&&!document.hidden){ var r=c.getBoundingClientRect(); if(r.bottom>0&&r.top<innerHeight) set(i+1,true);} },6500);
    set(0,false);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',lcMbaInit); else lcMbaInit();
  window.lcMbaInit=lcMbaInit;
})();

(function(){
  function lcPressInit(){
    var c=document.querySelector('[data-lc-press]'); if(!c||c.__lc) return; c.__lc=1;
    var st=[].slice.call(c.querySelectorAll('.lc-press-story')), lg=[].slice.call(c.querySelectorAll('.lc-press-logo')), i=0, paused=false, seen=false,
        rm=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function run(){c.classList.remove('lc-run'); void c.offsetWidth; if(!rm&&seen) c.classList.add('lc-run');}
    function set(n){ i=(n+st.length)%st.length;
      st.forEach(function(e,k){var on=k===i; e.classList.toggle('is-active',on); if(on){e.removeAttribute('aria-hidden'); e.removeAttribute('tabindex');} else {e.setAttribute('aria-hidden','true'); e.setAttribute('tabindex','-1');}});
      lg.forEach(function(b,k){b.setAttribute('data-on',k===i?'true':'false');}); run(); }
    lg.forEach(function(b,k){ b.addEventListener('mouseenter',function(){set(k);}); b.addEventListener('focus',function(){set(k);}); });
    function pause(v){paused=v; c.classList.toggle('is-paused',v);}
    c.addEventListener('mouseenter',function(){pause(true);}); c.addEventListener('mouseleave',function(){pause(false);});
    c.addEventListener('focusin',function(){pause(true);}); c.addEventListener('focusout',function(){pause(false);});
    if('IntersectionObserver' in window) new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&!seen){seen=true; run();}});},{threshold:.4}).observe(c); else seen=true;
    if(!rm) setInterval(function(){ if(!paused&&seen&&!document.hidden){var r=c.getBoundingClientRect(); if(r.bottom>0&&r.top<innerHeight) set(i+1);} },5500);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',lcPressInit); else lcPressInit();
})();

(function(){
  function lcMethInit(){
    var w=document.querySelector('[data-lc-meth]'); if(!w||w.__lc) return; w.__lc=1;
    var tabs=[].slice.call(w.querySelectorAll('.lc-meth-tab')), vis=document.querySelector('.lc-meth-vis'),
        nodes=vis?[].slice.call(vis.querySelectorAll('.lc-orb-node')):[];
    function sel(n,focus){
      tabs.forEach(function(t,k){var on=k===n; t.classList.toggle('is-sel',on);
        var p=document.getElementById(t.getAttribute('aria-controls')); if(p){ if(on) p.removeAttribute('hidden'); else p.setAttribute('hidden',''); }});
      var f=tabs[n].getAttribute('data-f'); if(vis) vis.setAttribute('data-focus',f);
      nodes.forEach(function(nd){ nd.classList.toggle('is-on',(' '+nd.getAttribute('data-f')+' ').indexOf(' '+f+' ')>-1); });
      if(focus) tabs[n].focus();
    }
    tabs.forEach(function(t,k){
      t.addEventListener('mouseenter',function(){sel(k);}); t.addEventListener('focus',function(){sel(k);});
      t.addEventListener('keydown',function(e){var n=null; if(e.key==='ArrowRight'||e.key==='ArrowDown') n=(k+1)%tabs.length; if(e.key==='ArrowLeft'||e.key==='ArrowUp') n=(k-1+tabs.length)%tabs.length; if(e.key==='Home') n=0; if(e.key==='End') n=tabs.length-1; if(n!==null){e.preventDefault(); sel(n,true);}});
    });
    sel(0);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',lcMethInit); else lcMethInit();
})();

(function(){
  function lcDetInit(){
    [].forEach.call(document.querySelectorAll('.lc-pt-link'),function(a){
      if(a.__lc) return; a.__lc=1;
      a.addEventListener('click',function(){var t=document.getElementById((a.getAttribute('href')||'').slice(1)); if(t&&t.tagName==='DETAILS') t.open=true;});
    });
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',lcDetInit); else lcDetInit();
})();

(function(){
  function lcNavInit(){
    var dds=[].slice.call(document.querySelectorAll('.nm-dd')); if(!dds.length||dds[0].__lc) return;
    var desk=function(){return window.innerWidth>1100;};
    function sync(){ dds.forEach(function(d){ var b=d.querySelector('.nm-dd-btn'); var open=desk()&&!d.classList.contains('is-closed')&&(d.classList.contains('is-open')||d.matches(':hover')||d.matches(':focus-within')); if(b) b.setAttribute('aria-expanded',open?'true':'false'); }); }
    function closeAll(except){ dds.forEach(function(d){ if(d!==except) d.classList.remove('is-open'); }); }
    dds.forEach(function(d){
      d.__lc=1; var b=d.querySelector('.nm-dd-btn');
      d.addEventListener('mouseenter',function(){ d.classList.remove('is-closed'); closeAll(d); sync(); });
      d.addEventListener('mouseleave',function(){ d.classList.remove('is-open'); setTimeout(sync,30); });
      d.addEventListener('focusin',function(){ d.classList.remove('is-closed'); sync(); });
      d.addEventListener('focusout',function(){ setTimeout(function(){ if(!d.contains(document.activeElement)) d.classList.remove('is-open'); sync(); },0); });
      if(b) b.addEventListener('click',function(e){ if(!desk()) return; var o=!d.classList.contains('is-open'); closeAll(d); d.classList.toggle('is-open',o); d.classList.toggle('is-closed',!o); if(!o) b.blur(); sync(); });
      d.addEventListener('keydown',function(e){ if(e.key==='Escape'){ d.classList.remove('is-open'); d.classList.add('is-closed'); if(b) b.focus(); sync(); } });
      d.addEventListener('click',function(e){ if(e.target.closest('a')){ d.classList.remove('is-open'); d.classList.add('is-closed'); if(document.activeElement) document.activeElement.blur(); sync(); } });
    });
    document.addEventListener('click',function(e){ if(!e.target.closest('.nm-dd')){ closeAll(); sync(); } });
    sync();
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',lcNavInit); else lcNavInit();
})();

(function(){
  function hbInit(){
    var root=document.querySelector('[data-hb]'); if(!root||root.__hb) return; root.__hb=1;
    var slides=[].slice.call(root.querySelectorAll('[data-hb-slide]')), tabs=[].slice.call(root.querySelectorAll('[data-hb-tab]'));
    var i=0, t=null, DUR=5500, paused=false;
    var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    root.style.setProperty('--hb-dur',DUR+'ms');
    function show(n){ i=(n+slides.length)%slides.length;
      slides.forEach(function(s,k){ s.classList.toggle('is-on',k===i); });
      tabs.forEach(function(b,k){ b.classList.remove('is-on'); });
      var b=tabs[i]; void b.offsetWidth; b.classList.add('is-on'); }
    function play(){ clearTimeout(t); if(paused||reduce) return; t=setTimeout(function(){ show(i+1); play(); },DUR); }
    tabs.forEach(function(b,k){ b.addEventListener('mouseenter',function(){ show(k); }); });
    root.addEventListener('mouseenter',function(){ paused=true; root.classList.add('is-paused'); clearTimeout(t); });
    root.addEventListener('mouseleave',function(){ paused=false; root.classList.remove('is-paused'); show(i); play(); });
    root.addEventListener('focusin',function(){ paused=true; root.classList.add('is-paused'); clearTimeout(t); });
    root.addEventListener('focusout',function(){ paused=false; root.classList.remove('is-paused'); play(); });
    document.addEventListener('visibilitychange',function(){ if(document.hidden) clearTimeout(t); else play(); });
    /* manual swipe / drag on the photos */
    var area=slides[0]&&slides[0].parentElement, sx=null, sy=null, moved=false;
    if(area){ area.style.touchAction='pan-y'; area.style.cursor='grab';
      area.addEventListener('pointerdown',function(e){ sx=e.clientX; sy=e.clientY; moved=false; },{passive:true});
      area.addEventListener('pointerup',function(e){ if(sx===null) return; var dx=e.clientX-sx, dy=e.clientY-sy; sx=null;
        if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)){ moved=true; show(i+(dx<0?1:-1)); play(); } },{passive:true});
      area.addEventListener('pointercancel',function(){ sx=null; });
      area.addEventListener('click',function(e){ if(moved){ e.preventDefault(); e.stopPropagation(); moved=false; } },true);
      area.addEventListener('dragstart',function(e){ e.preventDefault(); });
    }
    if(reduce) root.classList.add('is-paused');
    show(0); play();
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',hbInit); else hbInit();
})();
(function(){
  function ldInit(){
    var hero=document.querySelector('[data-ld-hero]'); if(!hero||hero.__ld) return; hero.__ld=1;
    var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var root=hero.closest('.nm-root');
    /* header appears once the hero is out of view */
    if(root&&'IntersectionObserver' in window){
      new IntersectionObserver(function(es){ es.forEach(function(e){ root.classList.toggle('ld-past',!e.isIntersecting); }); },{rootMargin:'-140px 0px 0px 0px'}).observe(hero);
    }
    /* photo crossfade */
    var ph=[].slice.call(hero.querySelectorAll('[data-ld-ph]')), pi=0;
    if(ph.length>1&&!reduce){ setInterval(function(){ if(document.hidden) return; var a=ph[pi]; pi=(pi+1)%ph.length; var n=ph[pi]; n.style.transition='none'; n.classList.remove('is-out'); void n.offsetWidth; n.style.transition=''; a.classList.remove('is-on'); a.classList.add('is-out'); n.classList.add('is-on'); },6000); }
    /* highlights card */
    var box=hero.querySelector('[data-ld-promo]');
    if(box){
      var sl=[].slice.call(box.querySelectorAll('[data-ld-pr]')), dots=[].slice.call(box.querySelectorAll('.ld-dots i')), k=0, t=null, hold=false;
      function show(n){ k=(n+sl.length)%sl.length; sl.forEach(function(s,j){ var on=j===k; s.classList.toggle('is-on',on); if(on) s.removeAttribute('hidden'); else s.setAttribute('hidden',''); }); dots.forEach(function(d,j){ d.classList.toggle('is-on',j===k); }); }
      function play(){ clearTimeout(t); if(reduce||hold) return; t=setTimeout(function(){ if(!document.hidden) show(k+1); play(); },7000); }
      box.querySelector('[data-ld-prev]').addEventListener('click',function(){ show(k-1); play(); });
      box.querySelector('[data-ld-next]').addEventListener('click',function(){ show(k+1); play(); });
      box.addEventListener('mouseenter',function(){ hold=true; clearTimeout(t); });
      box.addEventListener('mouseleave',function(){ hold=false; play(); });
      box.addEventListener('focusin',function(){ hold=true; clearTimeout(t); });
      box.addEventListener('focusout',function(){ hold=false; play(); });
      var sx=null; box.addEventListener('touchstart',function(e){ sx=e.touches[0].clientX; },{passive:true});
      box.addEventListener('touchend',function(e){ if(sx===null) return; var dx=e.changedTouches[0].clientX-sx; if(Math.abs(dx)>40){ show(k+(dx<0?1:-1)); play(); } sx=null; },{passive:true});
      play();
    }
    /* course row arrows */
    [].slice.call(document.querySelectorAll('[data-ld-scroll]')).forEach(function(b){
      b.addEventListener('click',function(){ var tr=document.getElementById(b.getAttribute('aria-controls')); if(!tr) return; var c=tr.querySelector('li'); var w=c?c.getBoundingClientRect().width+16:300; tr.scrollBy({left:w*(+b.getAttribute('data-ld-scroll')),behavior:reduce?'auto':'smooth'}); });
    });
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',ldInit); else ldInit();
})();

/* ldContactPrefill: /contact/?topic=..&msg=.. pre-fills the form */
(function(){ try{ var p=new URLSearchParams(location.search), tp=p.get('topic'), ms=p.get('msg'); if(!tp&&!ms) return;
  function go(){ if(tp){ var c=[].slice.call(document.querySelectorAll('[data-topic]')).filter(function(b){return b.getAttribute('data-topic')===tp;})[0]; if(c) c.click(); }
    var m=document.querySelector('#contact textarea'); if(m&&ms){ m.value=ms; m.dispatchEvent(new Event('input',{bubbles:true})); } }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',function(){ setTimeout(go,50); }); else setTimeout(go,50);
}catch(e){} })();

/* nvLock: lock page scroll while the mobile menu is open; return focus on close */
(function(){ function init(){ var t=document.querySelector('[data-menu-toggle]'); if(!t) return;
  var y=0; new MutationObserver(function(){ var open=t.getAttribute('aria-expanded')==='true', h=document.documentElement;
    if(open&&!h.classList.contains('nv-open')){ y=scrollY; h.classList.add('nv-open'); }
    else if(!open&&h.classList.contains('nv-open')){ h.classList.remove('nv-open'); window.scrollTo(0,y); if(document.activeElement===document.body) t.focus({preventScroll:true}); } }).observe(t,{attributes:true,attributeFilter:['aria-expanded']});
  window.addEventListener('popstate',function(){ if(t.getAttribute('aria-expanded')==='true') t.click(); });
 } if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init(); })();

/* nvHide: on phones/tablets, hide the header while scrolling down, show it when scrolling up */
(function(){ var mq=window.matchMedia('(max-width:1100px)'), last=window.scrollY, tick=false, h=document.documentElement;
  function upd(){ tick=false; var y=window.scrollY, d=y-last;
    if(!mq.matches||h.classList.contains('nv-open')||y<80){ h.classList.remove('nv-hide'); last=y; return; }
    if(d>6){ h.classList.add('nv-hide'); last=y; } else if(d<-6){ h.classList.remove('nv-hide'); last=y; } }
  window.addEventListener('scroll',function(){ if(!tick){ tick=true; requestAnimationFrame(upd); } },{passive:true});
  document.addEventListener('focusin',function(e){ if(e.target.closest&&e.target.closest('.nm-header')) h.classList.remove('nv-hide'); });
})();

/* YDC carousel */
(function(){
  var st=document.querySelector('.ydc-stage'); if(!st) return;
  var root=st.closest('.ydc'), cards=[].slice.call(st.querySelectorAll('.ydc-card')), caps=[].slice.call(root.querySelectorAll('.ydc-cap')), dots=[].slice.call(root.querySelectorAll('.ydc-dot'));
  var n=cards.length, cur=0, rm=window.matchMedia('(prefers-reduced-motion: reduce)').matches, DUR=5200, t0=0, paused=false, raf=0, seen=false;
  function off(i){ var d=((i-cur)%n+n)%n; if(d>n/2) d-=n; return d; }
  function render(){
    cards.forEach(function(c,i){ var o=off(i), a=Math.abs(o);
      c.style.setProperty('--o',o); c.style.setProperty('--a',a);
      c.classList.toggle('is-on',o===0); if(a>1) c.setAttribute('data-hide',''); else c.removeAttribute('data-hide');
      c.setAttribute('aria-hidden',o===0?'false':'true'); });
    caps.forEach(function(c,i){ c.classList.toggle('is-on',i===cur); });
    dots.forEach(function(d,i){ d.classList.toggle('is-on',i===cur); d.setAttribute('aria-current',i===cur?'true':'false'); d.style.setProperty('--p',0); });
  }
  function go(i){ cur=(i+n)%n; t0=performance.now(); render(); }
  function tick(now){
    if(!paused&&seen&&!document.hidden){ var p=Math.min(1,(now-t0)/DUR); var d=dots[cur]; if(d) d.style.setProperty('--p',p); if(p>=1) go(cur+1); }
    else t0=now-(parseFloat((dots[cur]||st).style.getPropertyValue('--p'))||0)*DUR;
    raf=requestAnimationFrame(tick);
  }
  root.querySelector('.ydc-prev').addEventListener('click',function(){go(cur-1);});
  root.querySelector('.ydc-next').addEventListener('click',function(){go(cur+1);});
  dots.forEach(function(d,i){ d.addEventListener('click',function(){go(i);}); });
  cards.forEach(function(c,i){ c.addEventListener('click',function(){ if(!moved&&i!==cur) go(i); }); });
  st.addEventListener('keydown',function(e){ if(e.key==='ArrowLeft'){go(cur-1);e.preventDefault();} if(e.key==='ArrowRight'){go(cur+1);e.preventDefault();} });
  [st,root.querySelector('.ydc-ctrl')].forEach(function(el){
    el.addEventListener('mouseenter',function(){paused=true;}); el.addEventListener('mouseleave',function(){paused=false;});
    el.addEventListener('focusin',function(){paused=true;}); el.addEventListener('focusout',function(){paused=false;}); });
  var sx=0, sy=0, dx=0, drag=false, moved=false;
  st.addEventListener('pointerdown',function(e){ drag=true; moved=false; sx=e.clientX; sy=e.clientY; dx=0; });
  st.addEventListener('pointermove',function(e){ if(!drag) return; dx=e.clientX-sx; if(Math.abs(dx)>8&&Math.abs(dx)>Math.abs(e.clientY-sy)){ moved=true; st.classList.add('is-drag'); } });
  function end(){ if(!drag) return; drag=false; st.classList.remove('is-drag'); if(moved&&Math.abs(dx)>40) go(cur+(dx<0?1:-1)); setTimeout(function(){moved=false;},0); }
  st.addEventListener('pointerup',end); st.addEventListener('pointercancel',end); st.addEventListener('pointerleave',end);
  if('IntersectionObserver' in window) new IntersectionObserver(function(es){ seen=es[0].isIntersecting; },{threshold:.35}).observe(st); else seen=true;
  render(); t0=performance.now();
  if(!rm) raf=requestAnimationFrame(tick);
})();
