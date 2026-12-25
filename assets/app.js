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
