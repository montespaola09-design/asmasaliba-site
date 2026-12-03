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
      tabs.forEach(function(t,k){var on=k===n; t.setAttribute('aria-selected',on?'true':'false'); t.tabIndex=on?0:-1;
        var p=document.getElementById(t.getAttribute('aria-controls')); if(p){ if(on) p.removeAttribute('hidden'); else p.setAttribute('hidden',''); }});
      var f=tabs[n].getAttribute('data-f'); if(vis) vis.setAttribute('data-focus',f);
      nodes.forEach(function(nd){ nd.classList.toggle('is-on',(' '+nd.getAttribute('data-f')+' ').indexOf(' '+f+' ')>-1); });
      if(focus) tabs[n].focus();
    }
    tabs.forEach(function(t,k){
      t.addEventListener('click',function(){sel(k);});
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
      tabs.forEach(function(b,k){ b.classList.remove('is-on'); b.setAttribute('aria-pressed',k===i?'true':'false'); });
      var b=tabs[i]; void b.offsetWidth; b.classList.add('is-on'); }
    function play(){ clearTimeout(t); if(paused||reduce) return; t=setTimeout(function(){ show(i+1); play(); },DUR); }
    tabs.forEach(function(b,k){ b.addEventListener('click',function(){ show(k); play(); }); });
    root.addEventListener('mouseenter',function(){ paused=true; root.classList.add('is-paused'); clearTimeout(t); });
    root.addEventListener('mouseleave',function(){ paused=false; root.classList.remove('is-paused'); show(i); play(); });
    root.addEventListener('focusin',function(){ paused=true; root.classList.add('is-paused'); clearTimeout(t); });
    root.addEventListener('focusout',function(){ paused=false; root.classList.remove('is-paused'); play(); });
    document.addEventListener('visibilitychange',function(){ if(document.hidden) clearTimeout(t); else play(); });
    if(reduce) root.classList.add('is-paused');
    show(0); play();
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',hbInit); else hbInit();
})();