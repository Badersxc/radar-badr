document.querySelectorAll('[data-copy]').forEach(b=>{const label=b.textContent;b.onclick=async()=>{try{await navigator.clipboard.writeText(b.dataset.copy)}catch(e){const t=document.createElement('textarea');t.value=b.dataset.copy;document.body.appendChild(t);t.select();document.execCommand('copy');t.remove()}b.textContent='تم النسخ ✓ الصقه عند الدفع';b.classList.add('copied');setTimeout(()=>{b.textContent=label;b.classList.remove('copied')},2400)}});
const q=document.getElementById('q');
if(q){const cards=[...document.querySelectorAll('.card[data-cat]')];let cat='الكل';
const norm=s=>s.replace(/radar-badr/[ً-ٰٟ]/g,'').replace(/radar-badr/[إأآ]/g,'ا').replace(/radar-badr/ة/g,'ه').replace(/radar-badr/ى/g,'ي').toLowerCase();
let empty=document.querySelector('.empty');
if(!empty){empty=document.createElement('p');empty.className='empty';empty.textContent='لا توجد عروض مطابقة — جرّب كلمة أخرى أو تصنيفًا مختلفًا.';empty.hidden=true;cards[0]?.parentNode.after(empty)}
function filt(){const t=norm(q.value.trim());let n=0;cards.forEach(c=>{const ok=(cat==='الكل'||c.dataset.cat===cat)&&norm(c.textContent).includes(t);c.style.display=ok?'':'none';if(ok)n++});
const count=document.getElementById('count');if(count)count.textContent=n===0?'لا نتائج':n===1?'عرض واحد':n+' عرضًا';
empty.hidden=n!==0}
q.oninput=filt;
document.querySelectorAll('.chip').forEach(ch=>ch.onclick=()=>{document.querySelectorAll('.chip').forEach(x=>{x.classList.remove('on');x.setAttribute('aria-pressed','false')});ch.classList.add('on');ch.setAttribute('aria-pressed','true');cat=ch.dataset.cat;filt()});
filt()}
// active bottom-nav item
const path=location.pathname;
document.querySelectorAll('.bottom-nav a').forEach(a=>{const href=a.getAttribute('href');const active=href==='/radar-badr/'?(path==='/radar-badr/'||path.endsWith('/radar-badr/')):path.includes(href);if(active){a.classList.add('on');a.setAttribute('aria-current','page')}});
// discount badge from verified offer text
document.querySelectorAll('.card').forEach(c=>{const m=c.querySelector('p:not(.terms)')?.textContent.match(/radar-badr/(\d{1,3})%/);if(m&&+m[1]>=10){const b=document.createElement('span');b.className='badge';b.textContent='خصم '+m[1]+'%';c.appendChild(b)}});

// House ad slots: labeled, dismissible, no external network or tracking.
(function(){
  const base=(document.currentScript?.src||'').replace(/radar-badr/assets\/app\.js.*$/,'')||'/radar-badr/';
  const dismissed=id=>{try{return localStorage.getItem('rb-ad-'+id)==='1'}catch(e){return false}};
  function slot(id,cls,html){
    if(dismissed(id))return null;
    const d=document.createElement('aside');
    d.className='ad-slot '+cls;d.setAttribute('aria-label','إعلان');
    d.innerHTML='<span class="ad-tag">إعلان</span>'+html+'<button class="ad-close" type="button" aria-label="إغلاق الإعلان">✕</button>';
    d.querySelector('.ad-close').onclick=()=>{try{localStorage.setItem('rb-ad-'+id,'1')}catch(e){}d.remove()};
    const cp=d.querySelector('[data-ad-copy]');
    if(cp)cp.onclick=async()=>{try{await navigator.clipboard.writeText(cp.dataset.adCopy)}catch(e){}cp.textContent='تم النسخ ✓';setTimeout(()=>cp.textContent='انسخ الكود',2400)};
    return d;
  }
  // 1) light top banner: noon code
  const header=document.querySelector('header');
  const top=slot('top','ad-top','<span class="ad-text"><strong>كود نون رادار بدر:</strong> خصم إضافي 10% حتى 35 ر.س بالكود <span class="ad-code" dir="auto">RADARSA</span></span><button class="ad-cta" type="button" data-ad-copy="RADARSA">انسخ الكود</button>');
  if(header&&top)header.after(top);
  // 2) in-feed banner inside offers grid: mumzworld code
  const grid=document.querySelector('.grid');
  const mid=slot('infeed','ad-infeed','<span class="ad-text"><strong>كود ممزورلد رادار بدر:</strong> خصم 10% بالكود <span class="ad-code" dir="auto">ONLY26</span> — تأكد من الخصم في السلة.</span><button class="ad-cta" type="button" data-ad-copy="ONLY26">انسخ الكود</button>');
  if(grid&&mid){const cards=grid.querySelectorAll('.card');const anchor=cards[Math.min(3,cards.length-1)];if(anchor)anchor.after(mid);else grid.appendChild(mid)}
  // 3) pre-footer banner: radar badr store
  const footer=document.querySelector('footer');
  const pre=slot('store','ad-preftr','<span class="ad-text"><strong>متجر رادار بدر:</strong> منتجات عملية مختارة بأسعار واضحة وطلب سهل.</span><a class="ad-cta" href="'+base+'store/">تسوق الآن</a>');
  if(footer&&pre){const wrap=document.createElement('div');wrap.className='wrap';wrap.appendChild(pre);footer.before(wrap)}
})();
