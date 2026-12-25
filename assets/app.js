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

// Local-only measurement: counts stay in this visitor's browser (localStorage).
// No external tracking, no network calls. Owner view: add ?rb-stats=1 to any page URL.
(function(){
  const KEY='rb-stats-v1';
  const load=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{copies:{},clicks:{}}}catch(e){return{copies:{},clicks:{}}}};
  const bump=(kind,name)=>{try{const s=load();s[kind][name]=(s[kind][name]||0)+1;s.updated=new Date().toISOString();localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}};
  document.addEventListener('click',e=>{
    const cp=e.target.closest('[data-copy],[data-ad-copy]');
    if(cp)bump('copies',cp.dataset.copy||cp.dataset.adCopy);
    const a=e.target.closest('a[href]');
    if(a){
      let host='';try{host=new URL(a.href).hostname}catch(err){}
      if(host&&host!==location.hostname)bump('clicks',host);
      if(a.href.includes('wa.me'))bump('clicks','whatsapp-order');
    }
  },true);
  if(new URLSearchParams(location.search).has('rb-stats')){
    const s=load();
    const rows=o=>Object.entries(o).sort((x,y)=>y[1]-x[1]).map(([k,v])=>'<tr><td dir="auto">'+k+'</td><td>'+v+'</td></tr>').join('')||'<tr><td colspan="2">لا بيانات بعد على هذا الجهاز</td></tr>';
    const d=document.createElement('section');
    d.className='wrap';d.style.cssText='background:var(--card);border:2px solid var(--teal);border-radius:18px;padding:16px;margin:16px auto';
    d.innerHTML='<h2>قياس رادار بدر المحلي (هذا الجهاز فقط)</h2><p>نسخ الأكواد والنقرات الخارجية محفوظة في هذا المتصفح فقط، دون أي تتبع خارجي. آخر تحديث: '+(s.updated||'—')+'</p><h3>نسخ الأكواد</h3><table>'+rows(s.copies)+'</table><h3>النقرات الخارجية</h3><table>'+rows(s.clicks)+'</table><p><button id="rb-export" type="button">تنزيل JSON</button> <button id="rb-reset" type="button">تصفير</button></p>';
    document.querySelector('main')?.prepend(d);
    d.querySelector('#rb-export').onclick=()=>{const b=new Blob([JSON.stringify(s,null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='radar-badr-local-stats.json';a.click()};
    d.querySelector('#rb-reset').onclick=()=>{try{localStorage.removeItem(KEY)}catch(e){}location.reload()};
  }
})();

// PWA: installable app (Android prompt / iOS instructions) + dark theme toggle.
(function(){
  const base=(document.currentScript?.src||'').replace(/radar-badr/assets\/app\.js.*$/,'')||'/radar-badr/';
  if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost')){
    addEventListener('load',()=>navigator.serviceWorker.register(base+'sw.js',{scope:base}).catch(()=>{}));
  }
  const bar=document.querySelector('header .bar');
  if(!bar)return;
  const wrap=document.createElement('div');wrap.className='pwa-actions';
  const moon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z"/radar-badr/></svg>';
  const sun='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/radar-badr/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/radar-badr/></svg>';
  const themeBtn=document.createElement('button');
  themeBtn.type='button';themeBtn.className='icon-btn';
  const paint=()=>{const dark=document.documentElement.dataset.theme==='dark';
    themeBtn.innerHTML=dark?sun:moon;
    themeBtn.setAttribute('aria-label',dark?'التبديل إلى الوضع النهاري':'التبديل إلى الوضع الليلي');
    themeBtn.title=themeBtn.getAttribute('aria-label')};
  themeBtn.onclick=()=>{const next=document.documentElement.dataset.theme==='dark'?'light':'dark';
    document.documentElement.dataset.theme=next;
    try{localStorage.setItem('rb-theme',next)}catch(e){}
    paint()};
  // follow device theme live while user has not chosen manually
  try{matchMedia('(prefers-color-scheme: dark)').addEventListener('change',e=>{
    if(!localStorage.getItem('rb-theme')){document.documentElement.dataset.theme=e.matches?'dark':'light';paint()}
  })}catch(e){}
  paint();
  wrap.appendChild(themeBtn);
  const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
  if(!standalone){
    const installBtn=document.createElement('button');
    installBtn.type='button';installBtn.className='install-btn';installBtn.textContent='تثبيت التطبيق';
    installBtn.hidden=true;
    let deferred=null;
    addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e;installBtn.hidden=false});
    addEventListener('appinstalled',()=>{installBtn.hidden=true;deferred=null});
    const isIOS=/iphone|ipad|ipod/i.test(navigator.userAgent);
    if(isIOS)installBtn.hidden=false;
    installBtn.onclick=async()=>{
      if(deferred){deferred.prompt();const choice=await deferred.userChoice.catch(()=>null);
        if(choice&&choice.outcome==='accepted')installBtn.hidden=true;deferred=null;return}
      // iOS Safari has no install prompt: show manual steps
      let dlg=document.querySelector('dialog.ios-install');
      if(!dlg){dlg=document.createElement('dialog');dlg.className='ios-install';
        dlg.innerHTML='<h2>تثبيت رادار بدر كتطبيق</h2><ol><li>اضغط زر <strong>المشاركة</strong> في متصفح سفاري (المربع مع السهم).</li><li>اختر <strong>«إضافة إلى الشاشة الرئيسية»</strong>.</li><li>اضغط <strong>«إضافة»</strong> وستظهر أيقونة رادار بدر على شاشتك.</li></ol><button class="btn" type="button">حسنًا</button>';
        dlg.querySelector('.btn').onclick=()=>dlg.close();
        document.body.appendChild(dlg)}
      if(dlg.showModal)dlg.showModal();else dlg.setAttribute('open','');
    };
    wrap.appendChild(installBtn);
  }
  bar.appendChild(wrap);
})();
