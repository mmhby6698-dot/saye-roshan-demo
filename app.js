(function(){
  var $=function(s,r){return (r||document).querySelector(s)};
  var $$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
  var D='۰۱۲۳۴۵۶۷۸۹';
  var toEn=function(s){return String(s).replace(/[۰-۹]/g,function(d){return D.indexOf(d)}).replace('٫','.')};
  var fa=function(n){return String(n).replace(/\d/g,function(d){return D[d]})};

  var b=$('.burger'), n=$('.nav');
  if(b){
    b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});
    $$('.nav a').forEach(function(a){a.addEventListener('click',function(){n.classList.remove('open');b.setAttribute('aria-expanded','false')})});
  }
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.1});
    $$('.reveal').forEach(function(el){io.observe(el)});
  } else $$('.reveal').forEach(function(el){el.classList.add('in')});

  $$('.item').forEach(function(it){
    var a=$('.order',it);
    $$('.sz',it).forEach(function(s){
      s.addEventListener('click',function(){
        $$('.sz',it).forEach(function(x){x.setAttribute('aria-pressed', x===s? 'true':'false')});
        var t='سلام، از سایت سایه‌روشن می‌خواهم سفارش بدهم:\n'+it.dataset.name+' — رنگ '+it.dataset.color+' — سایز '+s.textContent;
        a.href='https://wa.me/989120000000?text='+encodeURIComponent(t);
        a.textContent='سفارش سایز '+s.textContent+' در واتساپ';
        a.setAttribute('aria-disabled','false');
      });
    });
  });

  /* measurement → size */
  var chart=[
    {sz:'۳۶', bust:84, waist:66, hip:92},
    {sz:'۳۸', bust:88, waist:70, hip:96},
    {sz:'۴۰', bust:92, waist:74, hip:100},
    {sz:'۴۲', bust:96, waist:78, hip:104},
    {sz:'۴۴', bust:100, waist:82, hip:108},
    {sz:'۴۶', bust:104, waist:86, hip:112}
  ];
  function suggest(){
    var bust=+toEn($('#bust')?$('#bust').value:'');
    var waist=+toEn($('#waist')?$('#waist').value:'');
    var hip=+toEn($('#hip')?$('#hip').value:'');
    var out=$('#sizehint');
    $$('tbody tr').forEach(function(tr){tr.classList.remove('on')});
    if(!out) return;
    if(!bust||!waist||!hip){ out.textContent='هر سه عدد را وارد کنید تا سایز پیشنهاد شود.'; return; }
    var best=chart[0], bestS=1e9;
    chart.forEach(function(c){
      var s=Math.max(0,bust-c.bust)+Math.max(0,waist-c.waist)+Math.max(0,hip-c.hip);
      /* prefer the smallest size that still fits; if none, closest */
      if(s<bestS){bestS=s;best=c}
    });
    /* if measurements exceed a size in any dimension, bump up */
    var fit=null;
    chart.forEach(function(c){
      if(bust<=c.bust+2 && waist<=c.waist+2 && hip<=c.hip+2){
        if(!fit) fit=c;
      }
    });
    var pick=fit||chart[chart.length-1];
    var row=$('tbody tr[data-sz="'+pick.sz+'"]');
    if(row) row.classList.add('on');
    if(!fit && (bust>106||waist>88||hip>114)){
      out.innerHTML='اعداد شما از جدول عبور می‌کند. <b>دوخت سفارشی</b> را در واتساپ بپرسید؛ معمولاً هفت تا ده روز طول می‌کشد.';
    } else {
      out.innerHTML='سایز پیشنهادی: <b>'+pick.sz+'</b> — اگر بین دو سایز بودید، بزرگ‌تر را بگیرید.';
    }
  }
  ['bust','waist','hip'].forEach(function(id){
    var el=$('#'+id); if(el) el.addEventListener('input',suggest);
  });
})();
