// رسم صفحة البروفايل — نفس الكود للمعاينة وللصفحة المنشورة
(()=>{
const el=(t,c,txt)=>{const e=document.createElement(t);if(c)e.className=c;if(txt!=null)e.textContent=txt;return e};
const svg=(name)=>{const i=window.ICONS[name];if(!i)return null;const s=el('span','ic');
  s.innerHTML=i[0]==='l'?`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${i[1]}</svg>`:`<svg viewBox="0 0 24 24" fill="currentColor"><path d="${i[1]}"/></svg>`;return s};
const color=(v,d)=>/^#[0-9a-f]{6}$/i.test(v)?v:d;
const num=(v,d,a,b)=>Number.isFinite(+v)?Math.min(b,Math.max(a,+v)):d;
const pick=(v,list)=>list.includes(v)?v:list[0];
// ما نسمح إلا بروابط آمنة
const safeUrl=u=>{u=String(u||'').trim();if(!u)return null;if(/^(mailto:|tel:)/i.test(u))return u;
  if(!/^[a-z][a-z0-9+.-]*:/i.test(u))u='https://'+u;try{const x=new URL(u);return /^https?:$/.test(x.protocol)?x.href:null}catch{return null}};
const safeImg=u=>{u=String(u||'');return /^data:image\/(jpeg|png|webp);base64,[a-z0-9+/=]+$/i.test(u)||/^https:\/\//i.test(u)?u:null};
const cssUrl=u=>`url("${u.replace(/["\\\n\r]/g,encodeURIComponent)}")`;
const FONTS=['IBM Plex Sans Arabic','Tajawal','Cairo','Almarai','Readex Pro','Reem Kufi'];

function render(root,p,{preview=false}={}){
  const t=p.theme||{};
  root.className='pg';root.dir=t.dir==='ltr'?'ltr':'rtl';root.replaceChildren();
  const s=root.style;
  const set=(k,v)=>s.setProperty(k,v);
  set('--bg',color(t.bg,'#f6f5ff'));set('--bg2',color(t.bg2,'#dcd8ff'));set('--angle',num(t.angle,160,0,360)+'deg');
  set('--fg',color(t.fg,'#17152b'));set('--btn',color(t.btn,'#ffffff'));set('--btnfg',color(t.btnfg,'#17152b'));set('--ac',color(t.accent,'#5b4bff'));
  set('--r',num(t.radius,18,0,40)+'px');set('--gap',num(t.gap,12,4,32)+'px');set('--w',num(t.width,480,320,760)+'px');
  set('--av',num(t.avatarSize,104,56,180)+'px');set('--fs',num(t.fontSize,16,13,22)+'px');set('--pad',num(t.btnPad,16,8,28)+'px');
  set('font-family',`"${pick(t.font,FONTS)}",system-ui,sans-serif`);
  const bgType=pick(t.bgType,['gradient','solid','aurora','dots','grid','image']);
  root.classList.add('bg-'+bgType,'al-'+pick(t.align,['center','start']),'an-'+pick(t.anim,['rise','none','fade','pop']));
  const bgi=safeImg(t.bgImage);
  if(bgType==='image'&&bgi){set('--bgimg',cssUrl(bgi));set('--dim',num(t.dim,30,0,85)/100)}

  const col=el('div','col');root.append(col);
  const cover=safeImg(p.cover);
  if(cover){const c=el('div','cover');c.style.backgroundImage=cssUrl(cover);col.append(c);col.classList.add('has-cover')}
  const shape=pick(t.avatarShape,['circle','rounded','square','hidden']);
  if(shape!=='hidden'){const a=el('div','av '+shape+(t.ring?' ring':''));const src=safeImg(p.avatar);
    if(src){const i=el('img');i.src=src;i.alt='';a.append(i)}else a.textContent=(p.title||'?').trim().charAt(0).toUpperCase();col.append(a)}
  if(p.title)col.append(el('h1',null,p.title));
  if(p.bio)col.append(el('p','bio',p.bio));
  if(p.status){const b=el('div','status');b.append(el('i'),el('span',null,p.status));col.append(b)}

  const layout=pick(t.layout,['list','grid','tiles']);
  const style=pick(t.btnStyle,['fill','outline','glass','soft','shadow','arrow','flow']);
  const list=el('div','blocks ly-'+layout);col.append(list);
  (p.blocks||[]).slice(0,60).forEach((b,n)=>{
    let node;
    if(b.type==='link'){
      const url=safeUrl(b.url);node=el('a','btn st-'+style+(b.featured?' featured':''));
      if(url){node.href=url;node.target='_blank';node.rel='noopener noreferrer nofollow ugc'}
      if(b.color){node.style.setProperty('--btn',color(b.color,'#ffffff'));node.style.setProperty('--btnfg',color(b.textColor,'#ffffff'));node.classList.add('custom')}
      const ic=svg(b.icon);if(ic)node.append(ic);
      const tx=el('span','tx');tx.append(el('b',null,b.title||(root.dir==='ltr'?'Link':'رابط')));if(b.note)tx.append(el('small',null,b.note));node.append(tx);
      if(style==='arrow'){const ar=el('span','arr',root.dir==='rtl'?'←':'→');node.append(ar)}
    }else if(b.type==='heading'){node=el('h2',null,b.title)}
    else if(b.type==='text'){node=el('p','text',b.title)}
    else if(b.type==='divider'){node=el('hr')}
    else if(b.type==='image'){const src=safeImg(b.src);if(!src)return;node=el('img','pic');node.src=src;node.alt=b.title||''}
    else if(b.type==='socials'){node=el('div','socials');(b.items||[]).slice(0,20).forEach(x=>{const url=safeUrl(x.url),ic=svg(x.icon);if(!ic)return;
        const a=el('a');if(url){a.href=url;a.target='_blank';a.rel='noopener noreferrer nofollow ugc'}a.setAttribute('aria-label',x.icon);a.append(ic);node.append(a)})}
    else return;
    node.classList.add('blk');node.style.animationDelay=(preview?0:n*60)+'ms';list.append(node);
  });
  if(preview)root.classList.remove('an-rise','an-fade','an-pop');
  if(!t.hideBrand){const f=el('a','brand',root.dir==='ltr'?'Make your page on PROCRET':'صمّم صفحتك على PROCRET');f.href='/';col.append(f)}
  root.onclick=preview?e=>{if(e.target.closest('a'))e.preventDefault()}:null;
}
window.PR={el,svg,render,safeUrl,FONTS};
})();
