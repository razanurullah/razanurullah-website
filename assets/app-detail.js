(function(){
  "use strict";
  var enBtn=document.getElementById('langEn');
  var bnBtn=document.getElementById('langBn');
  var titles={en:document.title,bn:document.documentElement.getAttribute('data-title-bn')||document.title};
  var metaDesc=document.querySelector('meta[name="description"]');
  var descs={en:metaDesc?metaDesc.getAttribute('content'):null,
             bn:document.documentElement.getAttribute('data-description-bn')};
  var current='en';
  function setLang(lang){
    lang=(lang==='bn')?'bn':'en';
    current=lang;
    document.documentElement.lang=lang;
    document.title=titles[lang];
    if(metaDesc&&descs[lang])metaDesc.setAttribute('content',descs[lang]);
    var nodes=document.querySelectorAll('[data-en]');
    for(var i=0;i<nodes.length;i++){
      var t=nodes[i].getAttribute('data-'+lang);
      if(t!==null)nodes[i].textContent=t;
    }
    var aria=document.querySelectorAll('[data-aria-en]');
    for(var j=0;j<aria.length;j++){
      var a=aria[j].getAttribute('data-aria-'+lang);
      if(a!==null)aria[j].setAttribute('aria-label',a);
    }
    if(enBtn){enBtn.classList.toggle('active',lang==='en');enBtn.setAttribute('aria-pressed',String(lang==='en'));}
    if(bnBtn){bnBtn.classList.toggle('active',lang==='bn');bnBtn.setAttribute('aria-pressed',String(lang==='bn'));}
    try{localStorage.setItem('ru-lang',lang);}catch(e){}
  }
  if(enBtn)enBtn.addEventListener('click',function(){setLang('en');});
  if(bnBtn)bnBtn.addEventListener('click',function(){setLang('bn');});
  var initial=null;
  try{
    var q=new URLSearchParams(window.location.search).get('lang');
    if(q==='bn'||q==='en')initial=q;
  }catch(e){}
  if(!initial){try{initial=localStorage.getItem('ru-lang');}catch(e){}}
  if(initial==='bn'||initial==='en')setLang(initial);

  var shareBtn=document.querySelector('[data-share]');
  if(shareBtn){
    shareBtn.addEventListener('click',function(){
      var url=window.location.href.split('#')[0];
      var data={title:document.title,text:document.title,url:url};
      function feedback(){
        shareBtn.textContent=(current==='bn')?'লিংক কপি হয়েছে':'Link copied';
        setTimeout(function(){
          shareBtn.textContent=shareBtn.getAttribute('data-'+current)||'Share';
        },2200);
      }
      function copyFallback(){
        if(navigator.clipboard&&navigator.clipboard.writeText){
          navigator.clipboard.writeText(url).then(feedback,function(){});
        }else{
          var ta=document.createElement('textarea');
          ta.value=url;ta.style.position='fixed';ta.style.opacity='0';
          document.body.appendChild(ta);ta.select();
          try{document.execCommand('copy');feedback();}catch(e){}
          document.body.removeChild(ta);
        }
      }
      if(navigator.share){
        navigator.share(data).catch(function(err){
          if(!err||err.name!=='AbortError')copyFallback();
        });
      }else{
        copyFallback();
      }
    });
  }
})();

/* Lazy video posters: load poster only near viewport; video itself preload=none until play. */
(function(){
  var vids=document.querySelectorAll('video[data-poster]');
  function show(v){ if(v.dataset.poster){ v.poster=v.dataset.poster; delete v.dataset.poster; } }
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ show(e.target); io.unobserve(e.target); } });
    },{rootMargin:'400px'});
    vids.forEach(function(v){ io.observe(v); });
  }else{ vids.forEach(show); }
})();
