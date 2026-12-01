(function(){
  // mobile menu
  var btn=document.querySelector('.menu-btn'),nav=document.querySelector('.gnav');
  if(btn&&nav){btn.addEventListener('click',function(){var o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':'';});}
  // reveal
  var els=document.querySelectorAll('.rv');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{rootMargin:'0px 0px -8% 0px'});
    els.forEach(function(el){io.observe(el);});
  }else{els.forEach(function(el){el.classList.add('in');});}
  // lightbox for handwritten
  var lb=document.createElement('div');lb.className='lightbox';lb.innerHTML='<img alt="">';document.body.appendChild(lb);
  document.querySelectorAll('[data-zoom]').forEach(function(img){img.addEventListener('click',function(){lb.querySelector('img').src=img.src;lb.querySelector('img').alt=img.alt;lb.classList.add('on');});});
  lb.addEventListener('click',function(){lb.classList.remove('on');});
  // column filter
  var fb=document.querySelectorAll('.col-filter button');
  fb.forEach(function(b){b.addEventListener('click',function(){
    fb.forEach(function(x){x.classList.remove('on');});b.classList.add('on');
    var c=b.dataset.cat;
    document.querySelectorAll('.col-card').forEach(function(card){card.hidden=!(c==='all'||card.dataset.cat===c);});
  });});
})();

// conversion tracking (GA4 key events: phone_click / line_click)
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('a[href]');
  if (!a || typeof gtag !== 'function') return;
  var href = a.getAttribute('href');
  if (href.indexOf('tel:') === 0) {
    gtag('event', 'phone_click', { page_path: location.pathname });
  } else if (href.indexOf('lin.ee/') !== -1) {
    gtag('event', 'line_click', { page_path: location.pathname });
  }
});
