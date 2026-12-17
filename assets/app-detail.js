(function(){
  var titles={en:document.title,bn:document.documentElement.getAttribute('data-title-bn')||document.title};
  function setLang(lang){
    lang=(lang==='bn')?'bn':'en';
    document.documentElement.lang=lang;
    document.title=titles[lang];
    var nodes=document.querySelectorAll('[data-en]');
    for(var i=0;i<nodes.length;i++){
      var t=nodes[i].getAttribute('data-'+lang);
      if(t!==null)nodes[i].textContent=t;
    }
    document.getElementById('langEn').classList.toggle('active',lang==='en');
    document.getElementById('langBn').classList.toggle('active',lang==='bn');
    try{localStorage.setItem('ru-lang',lang);}catch(e){}
  }
  document.getElementById('langEn').addEventListener('click',function(){setLang('en');});
  document.getElementById('langBn').addEventListener('click',function(){setLang('bn');});
  var saved=null;try{saved=localStorage.getItem('ru-lang');}catch(e){}
  if(saved==='bn')setLang('bn');
})();
