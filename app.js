(()=>{
const {el,svg,render,FONTS}=window.PR;
const {T}=window.I18N, API=window.PROCRET_API, app=document.getElementById('app');
const HOST='procret.marwanbarbood.com';
const NAME_RE=/^[a-z0-9][a-z0-9-]{1,29}$/;
const RESERVED=['edit','admin','api','app','new','index','404','assets','static','login','help','procret','www'];
const store={get:k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}}};
const api=async(path,opt={})=>{const r=await fetch(API+path,{...opt,headers:{'content-type':'application/json',...(opt.headers||{})}});
  const j=await r.json().catch(()=>({}));if(!r.ok){const e=new Error(j.error||'server');e.status=r.status;throw e}return j};

// ===== المنصات: المستخدم يكتب رقمه أو اسم حسابه والرابط يتكون لحاله =====
const at=base=>v=>base+encodeURIComponent(v.replace(/^@+/,''));
const digits=v=>{let n=v.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/\D/g,'').replace(/^00/,'');return /^05\d{8}$/.test(n)?'966'+n.slice(1):n};
const NUM=['رقم الجوال','05xxxxxxxx'],USER=['اسم الحساب','username'];
const P={
 whatsapp:['واتساب',NUM,v=>'https://wa.me/'+digits(v)],
 instagram:['انستقرام',USER,at('https://instagram.com/')],
 x:['إكس',USER,at('https://x.com/')],
 snapchat:['سناب شات',USER,at('https://snapchat.com/add/')],
 tiktok:['تيك توك',USER,at('https://tiktok.com/@')],
 youtube:['يوتيوب',USER,at('https://youtube.com/@')],
 telegram:['تيليجرام',USER,at('https://t.me/')],
 threads:['ثريدز',USER,at('https://threads.net/@')],
 facebook:['فيسبوك',USER,at('https://facebook.com/')],
 github:['GitHub',USER,at('https://github.com/')],
 twitch:['تويتش',USER,at('https://twitch.tv/')],
 kick:['كيك',USER,at('https://kick.com/')],
 phone:['اتصال',NUM,v=>'tel:+'+digits(v)],
 mail:['إيميل',['الإيميل','name@example.com'],v=>'mailto:'+v],
};
// لو لصق رابط كامل نخليه مثل ما هو
const toUrl=(k,v)=>{v=(v||'').trim();if(!v)return '';if(/^(https?:|mailto:|tel:)/i.test(v))return v;if(v.includes('/'))return 'https://'+v;return P[k]?P[k][2](v):v};

// ===== القوالب الجاهزة =====
const BASE={dir:'rtl',bgType:'gradient',bg:'#f2f2f2',bg2:'#cfcfcf',angle:160,fg:'#0a0a0a',btn:'#ffffff',btnfg:'#0a0a0a',accent:'#1c1c1c',btnStyle:'fill',layout:'list',radius:18,gap:12,width:480,avatarShape:'circle',avatarSize:104,ring:true,align:'center',font:'IBM Plex Sans Arabic',fontSize:16,btnPad:16,anim:'rise',dim:30,bgImage:'',hideBrand:false};
const PRESETS={
 'رمادي فاتح':{},
 'رمادي داكن':{bg:'#3a3a3a',bg2:'#141414',fg:'#f5f5f5',btn:'#e5e5e5',btnfg:'#111111',accent:'#f5f5f5'},
 'أسود':{bgType:'solid',bg:'#000000',fg:'#ffffff',btn:'#ffffff',btnfg:'#ffffff',accent:'#ffffff',btnStyle:'outline'},
 'أبيض':{bgType:'solid',bg:'#ffffff',fg:'#000000',btn:'#000000',btnfg:'#ffffff',accent:'#000000',btnStyle:'arrow',radius:40},
 'بنفسجي':{bg:'#f6f5ff',bg2:'#dcd8ff',fg:'#17152b',btnfg:'#17152b',accent:'#5b4bff'},
 'ليلي':{bgType:'aurora',bg:'#0b0b14',bg2:'#3b2fb8',fg:'#f4f3ff',btn:'#ffffff',btnfg:'#ffffff',accent:'#8b7dff',btnStyle:'glass'},
 'غروب':{bg:'#ff8a5c',bg2:'#c2338a',fg:'#ffffff',btn:'#ffffff',btnfg:'#7a1650',accent:'#ffd166',btnStyle:'arrow',radius:40},
 'نعناع':{bg:'#e9fbf3',bg2:'#bfeedd',fg:'#0d3b2e',btn:'#0d3b2e',btnfg:'#eafff6',accent:'#12b886',btnStyle:'flow',radius:40},
 'ورق':{bgType:'grid',bg:'#faf7ef',fg:'#1c1b18',btn:'#ffffff',btnfg:'#1c1b18',accent:'#ff5a1f',btnStyle:'shadow',radius:8,font:'Readex Pro'},
 'أسود فاخر':{bgType:'solid',bg:'#0c0c0d',fg:'#f5efe2',btn:'#d8b76a',btnfg:'#f5efe2',accent:'#d8b76a',btnStyle:'outline',radius:4,font:'Reem Kufi'},
 'نيون':{bgType:'dots',bg:'#07080a',fg:'#eaffd0',btn:'#b6ff3c',btnfg:'#0a0f00',accent:'#b6ff3c',btnStyle:'fill',radius:14},
 'سماوي':{bg:'#dff3ff',bg2:'#f9fdff',fg:'#08263f',btn:'#0a7cff',btnfg:'#0a3a66',accent:'#0a7cff',btnStyle:'soft',layout:'grid'},
};
const sample=(l=window.I18N.lang)=>{const ar=l==='ar';return {title:ar?'اسمك هنا':'Your name',bio:ar?'نبذة قصيرة عنك':'A short bio about you',status:'',avatar:'',cover:'',theme:{...BASE,dir:ar?'rtl':'ltr'},blocks:[
 {type:'link',title:ar?'موقعي':'My website',note:'',url:'',icon:'globe'},
 {type:'link',platform:'whatsapp',handle:'',title:ar?'واتساب':'WhatsApp',note:'',url:'',icon:'whatsapp'},
 {type:'socials',items:[{icon:'instagram',url:''},{icon:'x',url:''},{icon:'tiktok',url:''}]}]}};

// ===== صفحة منشورة =====
async function view(name){
  app.className='viewing';app.textContent='';const msg=el('div','msg','…');app.append(msg);
  try{const {data}=await api('/p/'+encodeURIComponent(name));document.title=(data.title||name)+' | PROCRET';
    const pg=el('div');app.replaceChildren(pg);render(pg,data)}
  catch(e){msg.replaceChildren(el('h1',null,T(e.status===404?'الصفحة غير موجودة':'تعذّر الاتصال بالخادم')),el('p',null,e.status===404?(window.I18N.lang==='ar'?`الاسم «${name}» متاح، خذه لك.`:`The name “${name}” is available. Claim it.`):T('حاول بعد شوي.')));
    const a=el('a','cta',T(e.status===404?'أنشئ هذه الصفحة':'الرئيسية'));a.href=e.status===404?'/?name='+encodeURIComponent(name):'/';msg.append(a)}
}

// ===== المحرر =====
function editor(){
  app.className='editing';
  const q=new URLSearchParams(location.search);
  let st=store.get('procret.draft')||{name:'',key:'',published:false,data:sample()};
  // المسودة اللي لسا على اللون الافتراضي القديم تاخذ الجديد
  if(!st.published&&st.data.theme?.bg==='#f6f5ff'&&st.data.theme?.accent==='#5b4bff')st.data.theme={...BASE};
  st.data.theme={...BASE,...st.data.theme};
  if(q.get('name')&&!st.published)st.name=q.get('name').toLowerCase();
  let tab='content', openBlock=-1;
  const d=()=>st.data, t=()=>st.data.theme;

  const top=el('header','top'),brand=el('div','logo','PROCRET'),actions=el('div','actions');
  const main=el('main'),panel=el('section','panel'),stage=el('section','stage'),phone=el('div','phone'),preview=el('div');
  phone.append(preview);stage.append(phone);main.append(panel,stage);
  const mob=el('button','mob',T('معاينة'));mob.onclick=()=>{const on=main.classList.toggle('show-preview');mob.textContent=T(on?'تعديل':'معاينة')};
  app.replaceChildren(top,main,mob);

  const root=document.documentElement,mode=el('button','mode');mode.type='button';
  const label=()=>{const n=T(root.dataset.mode==='dark'?'الوضع الفاتح':'الوضع الداكن');mode.setAttribute('aria-label',n);mode.title=n};
  mode.append(el('i'),svg('sun'),svg('moon'));mode.onclick=()=>{root.dataset.mode=root.dataset.mode==='dark'?'light':'dark';store.set('procret.mode',root.dataset.mode);label()};label();
  const langBtn=el('button','ghost lang',window.I18N.lang==='ar'?'EN':'عربي');langBtn.type='button';
  langBtn.onclick=()=>{const old=window.I18N.lang,next=old==='ar'?'en':'ar';
    // لو المستخدم ما غيّر المثال، نبدله بمثال اللغة الثانية
    const same=x=>JSON.stringify([x.title,x.bio,x.status,x.avatar,x.cover,x.blocks]);
    if(!st.published&&same(st.data)===same(sample(old)))st.data={...sample(next),theme:{...st.data.theme,dir:next==='ar'?'rtl':'ltr'}};
    window.I18N.set(next);store.set('procret.draft',st);editor()};
  const tools=el('div','row');tools.append(mode,langBtn,brand);
  let timer;
  const changed=()=>{render(preview,d(),{preview:true});clearTimeout(timer);timer=setTimeout(()=>{if(!store.set('procret.draft',st))toast('المسودة كبيرة، ما انحفظت في المتصفح')},250)};
  const toast=m=>{const x=el('div','toast',T(m));document.body.append(x);setTimeout(()=>x.remove(),2800)};
  const btn=(label,cls,fn,icon)=>{const b=el('button',cls);b.type='button';if(icon)b.append(svg(icon));if(label)b.append(el('span',null,T(label)));b.onclick=fn;return b};
  const field=(label,node)=>{const l=el('label','f');l.append(el('span',null,T(label)),node);return l};
  const input=(obj,key,label,{ph='',area=false,ltr=false,max=200}={})=>{const i=el(area?'textarea':'input');i.value=obj[key]||'';i.placeholder=T(ph);i.maxLength=max;if(ltr)i.dir='ltr';i.oninput=()=>{obj[key]=i.value;changed()};return field(label,i)};
  const colorF=(obj,key,label)=>{const i=el('input');i.type='color';i.value=obj[key]||'#ffffff';i.oninput=()=>{obj[key]=i.value;changed()};return field(label,i)};
  const range=(key,label,min,max)=>{const i=el('input');i.type='range';i.min=min;i.max=max;i.value=t()[key];i.oninput=()=>{t()[key]=+i.value;changed()};return field(label,i)};
  const chips=(key,label,opts)=>{const w=el('div','f'),c=el('div','chips');w.append(el('span',null,T(label)),c);
    opts.forEach(([v,n])=>{const b=btn(n,t()[key]===v?'on':'',()=>{t()[key]=v;[...c.children].forEach(x=>x.classList.remove('on'));b.classList.add('on');changed()});c.append(b)});return w};
  const toggle=(key,label)=>{const l=el('label','tg'),i=el('input');i.type='checkbox';i.checked=!!t()[key];i.onchange=()=>{t()[key]=i.checked;changed()};l.append(i,el('span',null,T(label)));return l};

  // تصغير الصور قبل الحفظ
  const shrink=(file,max,q=.82)=>new Promise((res,rej)=>{const img=new Image(),u=URL.createObjectURL(file);img.onload=()=>{const k=Math.min(1,max/Math.max(img.width,img.height)),c=el('canvas');c.width=img.width*k;c.height=img.height*k;c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(u);res(c.toDataURL('image/webp',q))};img.onerror=rej;img.src=u});
  const imageF=(obj,key,label,max)=>{const w=el('div','f'),row=el('div','row'),i=el('input');i.type='file';i.accept='image/*';i.hidden=true;
    i.onchange=async()=>{if(!i.files[0])return;try{obj[key]=await shrink(i.files[0],max);draw();changed()}catch{toast('ما قدرت أقرأ الصورة')}};
    row.append(btn(obj[key]?'غيّر الصورة':'ارفع صورة','ghost',()=>i.click(),'image'));if(obj[key])row.append(btn('حذف','ghost',()=>{obj[key]='';draw();changed()}));
    w.append(el('span',null,T(label)),row,i);return w};

  function iconPicker(current,done){
    const dlg=el('dialog','icons'),grid=el('div','igrid'),search=el('input');search.placeholder=T('ابحث: instagram, mail…');search.dir='ltr';
    const fill=()=>{grid.replaceChildren();if(!search.value)grid.append(btn('بدون','',()=>{done('');dlg.close()}));
      Object.keys(window.ICONS).filter(k=>k.includes(search.value.toLowerCase())).forEach(k=>{const b=btn('',k===current?'on':'',()=>{done(k);dlg.close()},k);b.title=k;grid.append(b)})};
    search.oninput=fill;fill();dlg.append(search,grid,btn('إغلاق','ghost',()=>dlg.close()));dlg.onclose=()=>dlg.remove();document.body.append(dlg);dlg.showModal();
  }

  const TYPES={link:['زر رابط','link'],socials:['صف أيقونات','users'],heading:['عنوان','pen-tool'],text:['نص','file-text'],image:['صورة','image'],divider:['فاصل','zap']};
  function blockCard(b,i){
    const c=el('div','card'),head=el('div','chead');c.draggable=openBlock!==i;
    c.ondragstart=e=>e.dataTransfer.setData('text/plain',i);c.ondragover=e=>e.preventDefault();
    c.ondrop=e=>{e.preventDefault();const from=+e.dataTransfer.getData('text/plain');const [m]=d().blocks.splice(from,1);d().blocks.splice(i,0,m);openBlock=-1;draw();changed()};
    const move=s=>{const j=i+s;if(j<0||j>=d().blocks.length)return;[d().blocks[i],d().blocks[j]]=[d().blocks[j],d().blocks[i]];openBlock=-1;draw();changed()};
    head.append(btn(b.title||TYPES[b.type][0],'title',()=>{openBlock=openBlock===i?-1:i;draw()},b.type==='link'&&b.icon||TYPES[b.type][1]),
      btn('↑','mini',()=>move(-1)),btn('↓','mini',()=>move(1)),btn('✕','mini',()=>{d().blocks.splice(i,1);openBlock=-1;draw();changed()}));
    c.append(head);if(openBlock!==i)return c;
    const body=el('div','cbody');c.append(body);
    if(b.type==='link'){
      const p=P[b.platform];let dest;
      if(p){const i=el('input');i.dir='ltr';i.value=b.handle||'';i.placeholder=p[1][1];i.maxLength=200;if(p[1]===NUM)i.inputMode='tel';
        i.oninput=()=>{b.handle=i.value;b.url=toUrl(b.platform,i.value);changed()};dest=field(p[1][0],i)}
      else dest=input(b,'url','الرابط',{ph:'https://…',ltr:true,max:600});
      body.append(dest,input(b,'title','عنوان الزر'),input(b,'note','وصف صغير (اختياري)'),
        btn(b.icon?'غيّر الأيقونة':'اختر أيقونة','ghost',()=>iconPicker(b.icon,v=>{b.icon=v;draw();changed()}),b.icon||'sparkles'));
      const l=el('label','tg'),x=el('input');x.type='checkbox';x.checked=!!b.featured;x.onchange=()=>{b.featured=x.checked;changed()};l.append(x,el('span',null,T('زر مميز (يلمع)')));body.append(l);
      if(b.color){const r=el('div','two');r.append(colorF(b,'color','لون الزر'),colorF(b,'textColor','لون الكتابة'));body.append(r,btn('رجّع لون القالب','ghost',()=>{delete b.color;delete b.textColor;draw();changed()}))}
      else body.append(btn('لون خاص لهذا الزر','ghost',()=>{b.color=t().accent;b.textColor='#ffffff';draw();changed()},'palette'));
    }else if(b.type==='heading')body.append(input(b,'title','العنوان'));
    else if(b.type==='text')body.append(input(b,'title','النص',{area:true,max:1000}));
    else if(b.type==='image')body.append(imageF(b,'src','الصورة',900),input(b,'title','وصف الصورة'));
    else if(b.type==='socials'){b.items||=[];b.items.forEach((x,k)=>{const r=el('div','row');const inp=el('input');inp.dir='ltr';const p=P[x.icon];inp.value=x.handle??x.url??'';inp.placeholder=T(p?p[1][0]:'الرابط');inp.setAttribute('aria-label',T(p?p[0]:x.icon)+' '+inp.placeholder);inp.maxLength=200;
        inp.oninput=()=>{x.handle=inp.value;x.url=toUrl(x.icon,inp.value);changed()};
        r.append(btn('','ghost',()=>iconPicker(x.icon,v=>{if(v){x.icon=v;x.url=toUrl(v,x.handle??x.url)}draw();changed()}),x.icon),inp,btn('✕','mini',()=>{b.items.splice(k,1);draw();changed()}));body.append(r)});
      body.append(btn('أضف أيقونة','ghost',()=>iconPicker('',v=>{if(v){b.items.push({icon:v,handle:'',url:''});draw();changed()}})))}
    else body.append(el('p','hint',T('خط فاصل بين العناصر')));
    return c;
  }

  function contentTab(){
    const out=[input(d(),'title','الاسم',{max:60}),input(d(),'bio','النبذة',{area:true,max:300}),input(d(),'status','شارة الحالة (اختياري)',{ph:'متاح للعمل',max:40}),
      imageF(d(),'avatar','صورتك',320),imageF(d(),'cover','غلاف فوق الصفحة',900),el('h3',null,T('محتوى الصفحة'))];
    d().blocks.forEach((b,i)=>out.push(blockCard(b,i)));
    const add=el('div','chips add');Object.entries(TYPES).forEach(([k,[n,ic]])=>add.append(btn(n,'',()=>{const b={type:k,title:''};if(k==='link')b.icon='link';if(k==='socials')b.items=['instagram','x','snapchat','tiktok'].map(icon=>({icon,handle:'',url:''}));d().blocks.push(b);openBlock=d().blocks.length-1;draw();changed()},ic)));
    const quick=el('div','quick');
    Object.entries(P).forEach(([k,[n]])=>quick.append(btn(n,'',()=>{d().blocks.push({type:'link',platform:k,handle:'',title:T(n),note:'',url:'',icon:k});openBlock=d().blocks.length-1;draw();changed();
      const c=panel.querySelectorAll('.card')[openBlock];c.scrollIntoView({block:'center'});c.querySelector('input').focus({preventScroll:true})},k)));
    out.push(el('h3',null,T('أضف حساب أو وسيلة تواصل')),quick,el('h3',null,T('أضف عنصر')),add);return out;
  }
  function themeTab(){
    const g=el('div','presets');Object.entries(PRESETS).forEach(([n,p])=>{const full={...BASE,...p};const b=btn(n,'preset',()=>{st.data.theme={...full,dir:t().dir,hideBrand:t().hideBrand,bgImage:t().bgImage};draw();changed()});
      b.style.background=`linear-gradient(150deg,${full.bg},${full.bgType==='solid'||full.bgType==='grid'||full.bgType==='dots'?full.bg:full.bg2})`;b.style.color=full.fg;const dot=el('i');dot.style.background=full.accent;b.prepend(dot);g.append(b)});
    return [el('h3',null,T('ابدأ من قالب')),g];
  }
  function styleTab(){
    const two=(...a)=>{const r=el('div','two');r.append(...a);return r};
    const font=el('select');FONTS.forEach(f=>{const o=el('option',null,f);o.value=f;font.append(o)});font.value=t().font;font.onchange=()=>{t().font=font.value;changed()};
    return [el('h3',null,T('الخلفية')),chips('bgType','نوعها',[['gradient','تدرج'],['solid','سادة'],['aurora','شفق متحرك'],['dots','نقاط'],['grid','شبكة'],['image','صورة']]),
      two(colorF(t(),'bg','اللون الأول'),colorF(t(),'bg2','اللون الثاني')),range('angle','زاوية التدرج',0,360),imageF(t(),'bgImage','صورة الخلفية',1400),range('dim','تعتيم الصورة',0,85),
      el('h3',null,T('الألوان')),two(colorF(t(),'fg','الكتابة'),colorF(t(),'accent','المميز')),two(colorF(t(),'btn','الأزرار'),colorF(t(),'btnfg','كتابة الأزرار')),
      el('h3',null,T('الأزرار')),chips('btnStyle','الشكل',[['fill','ممتلئ'],['outline','إطار'],['glass','زجاجي'],['soft','ناعم'],['shadow','ظل حاد'],['arrow','بسهم'],['flow','انسيابي']]),
      range('radius','استدارة الحواف',0,40),range('btnPad','ارتفاع الزر',8,28),range('gap','المسافة بين العناصر',4,32),
      el('h3',null,T('التخطيط')),chips('layout','ترتيب الأزرار',[['list','قائمة'],['grid','عمودين'],['tiles','مربعات']]),chips('align','المحاذاة',[['center','وسط'],['start','جانب']]),
      chips('dir','اتجاه الصفحة',[['rtl','عربي'],['ltr','English']]),range('width','عرض الصفحة',320,760),
      el('h3',null,T('الصورة والخط')),chips('avatarShape','شكل الصورة',[['circle','دائرة'],['rounded','مدورة'],['square','مربع'],['hidden','إخفاء']]),range('avatarSize','حجم الصورة',56,180),toggle('ring','إطار حول الصورة'),
      field('الخط',font),range('fontSize','حجم الخط',13,22),chips('anim','حركة الدخول',[['rise','صعود'],['fade','ظهور'],['pop','قفزة'],['none','بدون']]),toggle('hideBrand','إخفاء عبارة PROCRET أسفل الصفحة')];
  }

  function draw(){
    const y=panel.scrollTop;
    const tabs=el('nav','tabs');[['content','المحتوى'],['theme','القوالب'],['style','التصميم']].forEach(([k,n])=>tabs.append(btn(n,tab===k?'on':'',()=>{tab=k;draw();panel.scrollTop=0})));
    panel.replaceChildren(tabs,...({content:contentTab,theme:themeTab,style:styleTab})[tab]());panel.scrollTop=y;
    drawTop();
  }
  const newKey=()=>[...crypto.getRandomValues(new Uint8Array(24))].map(x=>x.toString(16).padStart(2,'0')).join('');
  const copy=async(text,m)=>{try{await navigator.clipboard.writeText(text);toast(m)}catch{prompt(T('انسخ الرابط يدوياً'),text)}};
  function drawTop(){
    actions.replaceChildren();
    const box=el('div','slug'),i=el('input');i.value=st.name;i.placeholder='your-name';i.dir='ltr';i.maxLength=30;i.disabled=st.published;i.setAttribute('aria-label',T('اسم صفحتك'));
    i.oninput=()=>{st.name=i.value=i.value.toLowerCase().replace(/[^a-z0-9-]/g,'');changed()};
    box.append(el('span',null,HOST+'/'),i);box.dir='ltr';
    actions.append(box,btn(st.published?'حفظ التغييرات':'انشر صفحتي','cta',publish,'rocket'));
    if(st.published){actions.append(btn('انسخ الرابط','ghost',()=>copy(`https://${HOST}/${st.name}`,'انتسخ رابط صفحتك'),'link'),
      btn('رابط التعديل السري','ghost',()=>copy(`https://${HOST}/#edit=${st.name}:${st.key}`,'انتسخ. احتفظ فيه ولا تعطيه أحد'),'user'),
      btn('صفحة جديدة','ghost',()=>{if(confirm(T('متأكد إنك حفظت رابط التعديل السري؟'))){st={name:'',key:'',published:false,data:sample()};draw();changed()}}))}
  }
  async function publish(){
    if(!NAME_RE.test(st.name)||RESERVED.includes(st.name))return toast('الاسم: من 2 إلى 30 حرف إنجليزي أو رقم أو - ، ومو محجوز');
    if(!st.key)st.key=newKey();
    try{await api('/p/'+st.name,{method:st.published?'PUT':'POST',headers:{'x-edit-key':st.key},body:JSON.stringify({data:d()})});
      st.published=true;store.set('procret.draft',st);draw();done()}
    catch(e){toast(e.status===409?'الاسم محجوز، جرّب غيره':e.status===413?'الصفحة كبيرة، صغّر الصور':e.status===403?'رابط التعديل غير صحيح':e.status===429?'محاولات كثيرة، انتظر شوي':'ما قدرت أوصل للخادم، مسودتك محفوظة')}
  }
  function done(){
    const dlg=el('dialog','done'),url=`https://${HOST}/${st.name}`,a=el('a',null,url);a.href=url;a.target='_blank';a.dir='ltr';
    dlg.append(el('h2',null,T('صفحتك جاهزة 🎉')),a,el('p',null,T('انسخ رابط التعديل السري واحفظه. بدونه ما تقدر تعدل من جهاز ثاني.')),
      btn('انسخ رابط الصفحة','cta',()=>copy(url,'انتسخ'),'link'),btn('انسخ رابط التعديل السري','ghost',()=>copy(`https://${HOST}/#edit=${st.name}:${st.key}`,'انتسخ'),'user'),btn('تمام','ghost',()=>dlg.close()));
    dlg.onclose=()=>dlg.remove();document.body.append(dlg);dlg.showModal();
  }
  top.append(tools,actions);draw();changed();

  // فتح من رابط التعديل السري
  const m=location.hash.match(/^#edit=([a-z0-9-]+):([a-f0-9]+)$/);
  if(m){history.replaceState(null,'','/');api('/p/'+m[1]).then(({data})=>{st={name:m[1],key:m[2],published:true,data};st.data.theme={...BASE,...data.theme};draw();changed()}).catch(()=>toast('ما قدرت أحمّل الصفحة'))}
}

const path=location.pathname.replace(/^\/|\/$/g,'').toLowerCase();
if(path&&path!=='index.html')view(path);else editor();
})();
