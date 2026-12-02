(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var b=$('.burger'),n=$('.nav');b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});
$$('.nav a').forEach(function(a){a.addEventListener('click',function(){n.classList.remove('open');b.setAttribute('aria-expanded',false)})});
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.1});$$('.reveal').forEach(function(el){io.observe(el)})}else $$('.reveal').forEach(function(el){el.classList.add('in')});
$$('.item').forEach(function(it){var a=$('.order',it);
 $$('.sz',it).forEach(function(s){s.addEventListener('click',function(){$$('.sz',it).forEach(function(x){x.setAttribute('aria-pressed',x===s)});
  var t='سلام، از سایت سایه‌روشن می‌خواهم سفارش بدهم:\n'+it.dataset.name+' — رنگ '+it.dataset.color+' — سایز '+s.textContent;
  a.href='https://wa.me/989120000000?text='+encodeURIComponent(t);a.textContent='سفارش سایز '+s.textContent+' در واتساپ';a.setAttribute('aria-disabled','false')})})});
})();
