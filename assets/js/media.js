/* IJP · Quản lý hình ảnh (khung ảnh, tải lên, thay ảnh).
   Cách hoạt động trên GitHub Pages (trang tĩnh, chưa có máy chủ):
   1. Tài khoản có quyền (media.manage, hoặc media.project cho dự án của mình) thấy nút "Tải ảnh lên / Thay ảnh" ở mọi khung ảnh.
   2. Ảnh được cắt đúng tỷ lệ, nén, lưu tạm trong trình duyệt (IndexedDB) và hiện ngay cho người đang đăng nhập.
   3. Bấm "Quản lý ảnh" > "Tải gói xuất bản (.zip)", giải nén và chép vào repository GitHub (giữ nguyên đường dẫn).
      Gói đã gồm assets/js/media-manifest.js. Sau khi trang cập nhật, mọi khách truy cập thấy ảnh mới. */
(function(){'use strict';
var VER=window.IJP_MEDIA_VER||{},LOCAL={},URLS={},dbp=null,MAXIN=15*1048576;
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return'&#'+c.charCodeAt(0)+';'})};
var ld=function(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}};
function user(){return window.IJP_AUTH?IJP_AUTH.user():null}
function P(a,p){return window.IJP_POLICY&&user()?IJP_POLICY.can(a,p).ok:false}
function isAdmin(){return P('media.manage')}
function allowed(k){if(isAdmin())return true;var m=/^project:(.+)$/.exec(k);return!!(m&&P('media.project',m[1]))}
function hs(s){var h=5381,i;for(i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))>>>0;return h.toString(36)}

/* ---- Danh mục khung ảnh ---- */
var GR={logo:'Nhận diện',home:'Trang chủ',gal:'Thư viện hoạt động',par:'Đối tác và nhà tài trợ',prj:'Ảnh dự án',mem:'Ảnh thành viên',news:'Ảnh tin tức'};
var ST=[
 {k:'logo',g:'logo',l:'Logo ĐHQGHN (thanh điều hướng)',p:'assets/images/logos/dhqghn.png',w:600,fit:'contain',x:'png',tip:'PNG nền trong suốt, rộng tối đa 600 px'},
 {k:'hero',g:'home',l:'Ảnh nền banner trang chủ',p:'assets/images/banners/hero.jpg',w:1920,h:640,tip:'Ngang, tỷ lệ 3:1, nên chọn ảnh tối hoặc ít chi tiết ở bên trái để chữ dễ đọc'},
 {k:'about',g:'home',l:'Ảnh giới thiệu chương trình',p:'assets/images/banners/about.jpg',w:1200,h:900,tip:'Tỷ lệ 4:3'}
];
(function(){var i;for(i=1;i<=6;i++)ST.push({k:'gal:'+i,g:'gal',l:'Ảnh hoạt động '+i,p:'assets/images/gallery/hoat-dong-'+i+'.jpg',w:1200,h:800,tip:'Tỷ lệ 3:2'});
for(i=1;i<=6;i++)ST.push({k:'par:'+i,g:'par',l:'Logo đối tác '+i,p:'assets/images/logos/doi-tac-'+i+'.png',w:480,fit:'contain',x:'png',tip:'PNG nền trong suốt, giữ nguyên tỷ lệ'})})();
function spec(k){var s=ST.filter(function(x){return x.k==k})[0];if(s)return s;var m=/^(project|member|news):(.+)$/.exec(k);if(!m)return null;var t=m[1],id=m[2],sf=id.replace(/[^A-Za-z0-9_-]/g,'_');
 if(t=='project')return{k:k,g:'prj',l:'Ảnh dự án '+id,p:'assets/images/projects/'+sf+'.jpg',w:1280,h:720,tip:'Tỷ lệ 16:9'};
 if(t=='member')return{k:k,g:'mem',l:'Ảnh thành viên '+id,p:'assets/images/members/'+sf+'.jpg',w:480,h:480,tip:'Ảnh vuông, chỉ dùng khi cá nhân đồng ý hiển thị'};
 return{k:k,g:'news',l:'Ảnh tin '+id,p:'assets/images/news/'+sf+'.jpg',w:1200,h:675,tip:'Tỷ lệ 16:9'}}
function urlFor(k){if(URLS[k])return URLS[k];var s=spec(k);if(s&&VER[k])return s.p+'?v='+VER[k];return null}

/* ---- Lưu tạm bằng IndexedDB ---- */
function db(){if(dbp)return dbp;dbp=new Promise(function(res,rej){if(!window.indexedDB)return rej(new Error('no idb'));var r=indexedDB.open('ijp_media',1);r.onupgradeneeded=function(){r.result.createObjectStore('img',{keyPath:'key'})};r.onsuccess=function(){res(r.result)};r.onerror=function(){rej(r.error)}});return dbp}
function tx(mode,fn){return db().then(function(d){return new Promise(function(res,rej){var t=d.transaction('img',mode),r=fn(t.objectStore('img'));t.oncomplete=function(){res(r&&r.result)};t.onerror=function(){rej(t.error)}})})}
function setLocal(rec){if(URLS[rec.key])URL.revokeObjectURL(URLS[rec.key]);LOCAL[rec.key]=rec;URLS[rec.key]=URL.createObjectURL(rec.blob)}
function load(){return tx('readonly',function(s){return s.getAll()}).then(function(all){(all||[]).forEach(function(r){if(VER[r.key]&&VER[r.key]>=r.ts){tx('readwrite',function(s){return s.delete(r.key)});return}setLocal(r)})}).catch(function(){})}

/* ---- Hiển thị ảnh vào các khung [data-slot] ---- */
function paint(el){var k=el.getAttribute('data-slot'),u=urlFor(k),ed=!el.hasAttribute('data-noedit')&&allowed(k),sig=k+'|'+(u||'')+'|'+(ed?1:0);if(el._sg===sig)return;el._sg=sig;
 if(el.tagName=='IMG'){if(u)el.src=u;return}
 if(el.hasAttribute('data-bgslot')){if(u){el.style.setProperty('--bgimg','url("'+u+'")');el.classList.add('has-img')}else{el.style.removeProperty('--bgimg');el.classList.remove('has-img')}}
 else{var im=el.querySelector(':scope>img.sl-img');
  if(u){if(!im){im=document.createElement('img');im.className='sl-img';im.loading='lazy';el.insertBefore(im,el.firstChild)}im.alt=el.getAttribute('data-alt')||(spec(k)||{}).l||'';im.onload=function(){el.classList.add('has-img')};im.onerror=function(){el.classList.remove('has-img');im.remove()};im.src=u}
  else{if(im)im.remove();el.classList.remove('has-img')}}
 var old=$(':scope>.sl-b',el);if(old)old.remove();
 if(ed){var b=document.createElement('span'),sm=el.hasAttribute('data-sm');b.className='sl-b';b.setAttribute('role','button');b.tabIndex=0;b.textContent=sm?'📷':(u?'📷 Thay ảnh':'📷 Tải ảnh lên');b.title=(u?'Thay ảnh: ':'Tải ảnh lên: ')+((spec(k)||{}).l||k);
  var go=function(e){e.stopPropagation();e.preventDefault();pick(k)};b.onclick=go;b.onkeydown=function(e){if(e.key=='Enter'||e.key==' ')go(e)};el.appendChild(b)}}
var pend=0;function paintAll(){pend=0;$$('[data-slot]').forEach(paint)}
function sched(){if(!pend){pend=1;requestAnimationFrame(paintAll)}}

/* ---- Chọn tệp, cắt, nén ---- */
function toast(m,bad){var t=$('#mg-t');if(!t){t=document.createElement('div');t.id='mg-t';t.setAttribute('role','status');document.body.appendChild(t)}t.textContent=m;t.className=bad?'bad on':'on';clearTimeout(t._h);t._h=setTimeout(function(){t.className=bad?'bad':''},4200)}
function pick(k){var s=spec(k);if(!s)return;var i=document.createElement('input');i.type='file';i.accept='image/jpeg,image/png,image/webp';i.onchange=function(){var f=i.files&&i.files[0];if(!f)return;
 if(!/^image\/(jpeg|png|webp)$/.test(f.type))return toast('Chỉ nhận ảnh JPG, PNG hoặc WebP.',1);if(f.size>MAXIN)return toast('Ảnh quá lớn (tối đa 15 MB). Hãy giảm kích thước rồi thử lại.',1);
 bmp(f).then(function(b){crop(b,s,function(blob){save(k,blob)})}).catch(function(){toast('Không đọc được ảnh này. Thử ảnh khác.',1)})};i.click()}
function bmp(f){if(window.createImageBitmap)return createImageBitmap(f,{imageOrientation:'from-image'}).catch(function(){return img(f)});return img(f)}
function img(f){return new Promise(function(res,rej){var u=URL.createObjectURL(f),i=new Image();i.onload=function(){res(i)};i.onerror=rej;i.src=u})}
function iw(b){return b.width||b.naturalWidth}function ih(b){return b.height||b.naturalHeight}
function crop(b,s,done){var W=iw(b),Hh=ih(b),contain=s.fit=='contain',png=s.x=='png',pw=Math.min(560,innerWidth-72),ph=contain?Math.min(Math.round(pw*Hh/W),300):Math.round(pw*s.h/s.w);if(!contain&&ph>innerHeight*.52){ph=Math.round(innerHeight*.52);pw=Math.round(ph*s.w/s.h)}
 var base=contain?Math.min(pw/W,ph/Hh):Math.max(pw/W,ph/Hh),z=1,ox=0,oy=0,ov=document.createElement('div');ov.className='ml';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');
 ov.innerHTML='<div class="mb"><h3>'+esc(s.l)+'</h3><p class="ij-n">'+(contain?'Ảnh được giữ nguyên tỷ lệ, không cắt.':'Kéo ảnh để chọn phần hiển thị, dùng thanh trượt để phóng to.')+' Kết quả: '+(contain?'tối đa ':'')+s.w+(contain?' px chiều rộng':'×'+s.h+' px')+'.</p><div class="mc"><canvas width="'+pw+'" height="'+ph+'" style="width:'+pw+'px;height:'+ph+'px;touch-action:none;cursor:'+(contain?'default':'grab')+'"></canvas></div>'+(contain?'':'<label class="mz">Phóng to <input type="range" min="1" max="3" step="0.01" value="1" aria-label="Phóng to"></label>')+'<div class="mf"><button type="button" class="ij-s gy" data-x="c">Hủy</button><button type="button" class="ij-s ok" data-x="o">Dùng ảnh này</button></div></div>';
 document.body.appendChild(ov);var cv=$('canvas',ov),cx=cv.getContext('2d'),rg=$('input',ov);
 function lim(){var dw=W*base*z,dh=Hh*base*z,mx=Math.max(0,(dw-pw)/2),my=Math.max(0,(dh-ph)/2);ox=Math.max(-mx,Math.min(mx,ox));oy=Math.max(-my,Math.min(my,oy))}
 function draw(){lim();cx.clearRect(0,0,pw,ph);if(contain||png){cx.fillStyle='#fff';cx.fillRect(0,0,pw,ph);cx.fillStyle='#e9eef0';for(var y=0;y<ph;y+=12)for(var x=(y/12)%2?0:12;x<pw;x+=24)cx.fillRect(x,y,12,12)}var dw=W*base*z,dh=Hh*base*z;cx.drawImage(b,(pw-dw)/2+ox,(ph-dh)/2+oy,dw,dh)}
 draw();var dr=null;if(!contain){cv.onpointerdown=function(e){dr={x:e.clientX,y:e.clientY,ox:ox,oy:oy};cv.setPointerCapture(e.pointerId);cv.style.cursor='grabbing'};cv.onpointermove=function(e){if(!dr)return;ox=dr.ox+e.clientX-dr.x;oy=dr.oy+e.clientY-dr.y;draw()};cv.onpointerup=cv.onpointercancel=function(){dr=null;cv.style.cursor='grab'};rg.oninput=function(){z=+rg.value;draw()}}
 function close(){document.removeEventListener('keydown',kd);ov.remove()}function kd(e){if(e.key=='Escape')close()}document.addEventListener('keydown',kd);
 ov.onclick=function(e){var x=e.target.getAttribute&&e.target.getAttribute('data-x');if(e.target==ov||x=='c')return close();if(x!='o')return;
  var ow,oh;if(contain){ow=Math.min(s.w,W);oh=Math.round(Hh*ow/W)}else{ow=s.w;oh=s.h}
  var oc=document.createElement('canvas');oc.width=ow;oc.height=oh;var o=oc.getContext('2d');o.imageSmoothingQuality='high';if(!png){o.fillStyle='#fff';o.fillRect(0,0,ow,oh)}
  if(contain)o.drawImage(b,0,0,ow,oh);else{var k=ow/pw,dw=W*base*z*k,dh=Hh*base*z*k;o.drawImage(b,(ow-dw)/2+ox*k,(oh-dh)/2+oy*k,dw,dh)}
  oc.toBlob(function(bl){if(!bl){toast('Không xử lý được ảnh.',1);return}close();done(bl)},png?'image/png':'image/jpeg',.86)};
 var fb=$('[data-x=o]',ov);if(fb)fb.focus()}

/* ---- Lưu, hoàn tác ---- */
function save(k,blob){var rec={key:k,blob:blob,ts:Date.now(),type:blob.type};setLocal(rec);
 tx('readwrite',function(s){return s.put(rec)}).then(function(){toast('Đã lưu ảnh ('+Math.round(blob.size/1024)+' KB). Bấm “Quản lý ảnh” > “Tải gói xuất bản” để đưa lên website chính thức.')}).catch(function(){toast('Trình duyệt không cho lưu tạm (chế độ riêng tư?). Ảnh chỉ hiện trong phiên này, hãy tải gói xuất bản ngay.',1)});
 if(window.IJP_AUTH&&IJP_AUTH.logEv)try{IJP_AUTH.logEv('Thay ảnh '+k,'')}catch(e){}
 sched();$$('[data-slot]').forEach(function(e){e._sg=null});paintAll();if($('#mg-d.on'))panel()}
function revert(k){if(URLS[k]){URL.revokeObjectURL(URLS[k]);delete URLS[k]}delete LOCAL[k];tx('readwrite',function(s){return s.delete(k)}).catch(function(){});$$('[data-slot]').forEach(function(e){e._sg=null});paintAll();panel()}

/* ---- Gói xuất bản (.zip, không nén vì JPG/PNG đã nén) ---- */
var CT=null;function crc(u){if(!CT){CT=[];for(var n=0,c,j;n<256;n++){c=n;for(j=0;j<8;j++)c=c&1?0xEDB88320^(c>>>1):c>>>1;CT[n]=c>>>0}}var c2=-1;for(var i=0;i<u.length;i++)c2=CT[(c2^u[i])&255]^(c2>>>8);return(c2^-1)>>>0}
function zip(fs){var en=new TextEncoder(),parts=[],cd=[],off=0,d=new Date(),tm=(d.getHours()<<11)|(d.getMinutes()<<5)|(d.getSeconds()>>1),dt=((d.getFullYear()-1980)<<9)|((d.getMonth()+1)<<5)|d.getDate(),cs=0;
 fs.forEach(function(f){var nb=en.encode(f.n),c=crc(f.d),h=new DataView(new ArrayBuffer(30));h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x0800,true);h.setUint16(8,0,true);h.setUint16(10,tm,true);h.setUint16(12,dt,true);h.setUint32(14,c,true);h.setUint32(18,f.d.length,true);h.setUint32(22,f.d.length,true);h.setUint16(26,nb.length,true);h.setUint16(28,0,true);
  parts.push(h.buffer,nb,f.d);var g=new DataView(new ArrayBuffer(46));g.setUint32(0,0x02014b50,true);g.setUint16(4,20,true);g.setUint16(6,20,true);g.setUint16(8,0x0800,true);g.setUint16(10,0,true);g.setUint16(12,tm,true);g.setUint16(14,dt,true);g.setUint32(16,c,true);g.setUint32(20,f.d.length,true);g.setUint32(24,f.d.length,true);g.setUint16(28,nb.length,true);g.setUint32(42,off,true);cd.push(g.buffer,nb);cs+=46+nb.length;off+=30+nb.length+f.d.length});
 var e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,fs.length,true);e.setUint16(10,fs.length,true);e.setUint32(12,cs,true);e.setUint32(16,off,true);return new Blob(parts.concat(cd,[e.buffer]),{type:'application/zip'})}
function exportZip(){var ks=Object.keys(LOCAL);if(!ks.length)return toast('Chưa có ảnh nào thay đổi.',1);var nv=Object.assign({},VER);
 Promise.all(ks.map(function(k){return LOCAL[k].blob.arrayBuffer().then(function(a){nv[k]=LOCAL[k].ts;return{n:spec(k).p,d:new Uint8Array(a)}})})).then(function(fs){
  var mf='/* Tự sinh bởi trình quản lý ảnh. Mỗi khóa là một khung ảnh đã có file thật; số là thời điểm cập nhật (dùng để làm mới bộ nhớ đệm). */\nwindow.IJP_MEDIA_VER='+JSON.stringify(nv,null,1)+';\n';
  fs.push({n:'assets/js/media-manifest.js',d:new TextEncoder().encode(mf)});var d=new Date(),n='ijp-anh-'+d.getFullYear()+('0'+(d.getMonth()+1)).slice(-2)+('0'+d.getDate()).slice(-2)+'.zip',a=document.createElement('a');a.href=URL.createObjectURL(zip(fs));a.download=n;document.body.appendChild(a);a.click();a.remove();toast('Đã tạo '+n+' gồm '+ks.length+' ảnh và file media-manifest.js.')})}

/* ---- Bảng quản lý ảnh ---- */
function catalog(){var o=ST.slice(),seen={},C=window.IJP_CATALOG||{};
 (C.projects||[]).concat(ld('ijp_projects_v1',[])).forEach(function(p){if(!p.c||seen['p'+p.c])return;seen['p'+p.c]=1;var s=spec('project:'+p.c);s.l='Ảnh dự án '+p.n+' ('+p.c+')';o.push(s)});
 (C.members||[]).forEach(function(u){var s=spec('member:'+u.id);s.l='Ảnh '+u.n+' ('+u.id+')';o.push(s)});
 ld('ijp_news',[]).forEach(function(r){var k='news:'+hs((r.d||'')+'|'+(r.t||'')),s=spec(k);s.l='Ảnh tin: '+(r.t||'(không tiêu đề)');o.push(s)});return o}
function panel(){var d=$('#mg-d');if(!d)return;var cs=catalog(),nl=Object.keys(LOCAL).length,h='<div class="mh"><h2>Quản lý hình ảnh</h2><button type="button" class="mx" data-m="x" aria-label="Đóng">×</button></div><div class="mbd"><div class="ij-m">Ảnh bạn tải lên đang được lưu <b>trong trình duyệt này</b>. Để mọi người cùng thấy: bấm <b>Tải gói xuất bản</b>, giải nén, chép các thư mục <code>assets</code> vào repository GitHub (giữ nguyên đường dẫn) rồi commit. Sau khi website cập nhật, bản nháp tự được dọn.</div><div class="ij-f" style="margin:10px 0"><button type="button" class="btn b1" style="border:0;cursor:pointer;padding:9px 18px" data-m="z"'+(nl?'':' disabled style="opacity:.5"')+'>Tải gói xuất bản (.zip)</button><span class="ij-n" style="align-self:center">'+(nl?nl+' ảnh chưa xuất bản':'Không có thay đổi chưa xuất bản')+'</span></div>';
 Object.keys(GR).forEach(function(g){var rows=cs.filter(function(s){return s.g==g});if(!rows.length)return;h+='<h3 class="mgh">'+GR[g]+'</h3>'+rows.map(function(s){var u=urlFor(s.k),stt=LOCAL[s.k]?'<span class="ij-s wn">Bản nháp, chưa xuất bản</span>':VER[s.k]?'<span class="ij-s ok">Đã xuất bản</span>':'<span class="ij-s gy">Chưa có ảnh</span>';return'<div class="mr"><div class="mt2">'+(u?'<img src="'+esc(u)+'" alt="">':'<i>＋</i>')+'</div><div class="mi"><b>'+esc(s.l)+'</b><div class="ij-n">'+esc(s.tip||'')+'</div>'+stt+'</div><div class="ma"><button type="button" class="ij-s ok" data-k="'+esc(s.k)+'" data-m="u">'+(u?'Thay ảnh':'Tải ảnh')+'</button>'+(LOCAL[s.k]?' <button type="button" class="ij-s gy" data-k="'+esc(s.k)+'" data-m="r">Hoàn tác</button>':'')+'</div></div>'}).join('')});
 d.innerHTML=h+'<p class="ij-n" style="margin-top:14px">Muốn gỡ hẳn một ảnh đã xuất bản: xóa file tương ứng trong repository và bỏ khóa của nó trong <code>assets/js/media-manifest.js</code>.</p></div>'}
function openP(){var d=$('#mg-d');if(!d){d=document.createElement('aside');d.id='mg-d';d.setAttribute('aria-label','Quản lý hình ảnh');d.onclick=function(e){var b=e.target.closest('[data-m]');if(!b)return;var m=b.dataset.m;if(m=='x')d.classList.remove('on');else if(m=='z')exportZip();else if(m=='u')pick(b.dataset.k);else if(m=='r'&&confirm('Bỏ bản nháp ảnh này và quay về ảnh đã xuất bản?'))revert(b.dataset.k)};document.body.appendChild(d)}panel();d.classList.add('on')}
function fab(){if(!isAdmin()||$('#mg-f'))return;var b=document.createElement('button');b.id='mg-f';b.type='button';b.textContent='🖼 Quản lý ảnh';b.onclick=openP;document.body.appendChild(b);document.body.classList.add('sl-admin')}

var CSS='[data-slot]{position:relative}[data-slot]>img.sl-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}'
+'.sl-b{position:absolute;top:8px;right:8px;z-index:4;background:rgba(13,33,69,.9);color:#fff;font:600 12px var(--font);padding:6px 11px;border-radius:99px;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.28);white-space:nowrap;line-height:1.2;border:1px solid rgba(255,255,255,.4)}.sl-b:hover,.sl-b:focus-visible{background:var(--g);outline:2px solid var(--gold2)}'
+'[data-sm]>.sl-b{top:auto;right:auto;left:50%;bottom:3px;transform:translateX(-50%);padding:2px 7px;font-size:11px}'
+'.sl-opt:not(.has-img){display:none}body.sl-admin .sl-opt:not(.has-img){display:block;min-height:120px;border:2px dashed #b9c8bd;border-radius:16px;background:#f4fbf7}body.sl-admin .sl-opt:not(.has-img)::after{content:attr(data-ph);position:absolute;left:14px;top:12px;font-size:13px;color:var(--mut);max-width:60%}'
+'body.sl-admin .sl-opt:not(.has-img)>.sl-b{top:50%;left:50%;right:auto;transform:translate(-50%,-50%)}'
+'.ij-h[data-bgslot].has-img{background:linear-gradient(135deg,rgba(13,33,69,.88),rgba(10,92,99,.74) 70%,rgba(10,125,75,.62)),var(--bgimg) center/cover}'
+'#mg-f{position:fixed;left:16px;bottom:16px;z-index:30;border:0;background:var(--navy);color:#fff;font:600 14px var(--font);padding:11px 18px;border-radius:99px;cursor:pointer;box-shadow:0 8px 22px rgba(13,33,69,.35)}#mg-f:hover{background:var(--g)}'
+'#mg-d{position:fixed;top:0;right:0;bottom:0;width:min(560px,100%);z-index:60;background:#fff;box-shadow:-12px 0 40px rgba(13,33,69,.25);transform:translateX(105%);transition:transform .25s;display:flex;flex-direction:column}#mg-d.on{transform:none}'
+'#mg-d .mh{display:flex;justify-content:space-between;align-items:center;padding:16px 20px;border-bottom:1px solid #eee;position:relative}#mg-d .mh h2{font-size:19px;color:var(--navy)}#mg-d .mx{position:static;border:0;background:none;font-size:30px;line-height:1;cursor:pointer;color:var(--mut)}#mg-d .mbd{overflow:auto;padding:16px 20px 30px}'
+'.mgh{margin:20px 0 8px;font-size:15px;color:var(--navy)}.mr{display:flex;gap:12px;align-items:center;padding:10px 0;border-bottom:1px solid #f0eadb}.mt2{width:84px;height:56px;flex:none;border-radius:10px;overflow:hidden;background:#edf3ee;display:grid;place-items:center;color:#9bb0a3;font-style:normal}.mt2 img{width:100%;height:100%;object-fit:contain;background:repeating-conic-gradient(#f3f5f4 0 25%,#fff 0 50%) 0 0/12px 12px}.mt2 i{font-style:normal;font-size:22px}.mi{flex:1;min-width:0;font-size:13.5px}.mi b{display:block;color:var(--navy);overflow-wrap:anywhere}.ma{display:flex;flex-direction:column;gap:6px}.ma button{border:0;cursor:pointer}'
+'.ml{position:fixed;inset:0;z-index:80;background:rgba(13,33,69,.62);display:grid;place-items:center;padding:16px}.mb{background:#fff;border-radius:20px;padding:22px;max-width:100%;width:max-content;min-width:min(420px,100%)}.mb h3{font-size:18px;color:var(--navy)}.mc{margin:14px 0;display:flex;justify-content:center}.mc canvas{border-radius:12px;max-width:100%;box-shadow:0 0 0 1px #d9dfe8}.mz{display:flex;gap:10px;align-items:center;font-size:14px;font-weight:600}.mz input{flex:1;accent-color:var(--g)}.mf{display:flex;justify-content:flex-end;gap:10px;margin-top:16px}.mf button{border:0;cursor:pointer;padding:10px 20px;font-size:14px}'
+'#mg-t{position:fixed;left:50%;bottom:24px;transform:translate(-50%,20px);z-index:90;background:var(--navy);color:#fff;padding:12px 20px;border-radius:14px;font-size:14px;max-width:min(520px,92vw);opacity:0;pointer-events:none;transition:.25s}#mg-t.on{opacity:1;transform:translate(-50%,0)}#mg-t.bad{background:#b3262e}'
+'@media(prefers-reduced-motion:reduce){#mg-d,#mg-t{transition:none}}';
var sty=document.createElement('style');sty.textContent=CSS;document.head.appendChild(sty);

window.IJP_MEDIA={url:urlFor,newsKey:function(r){return'news:'+hs((r.d||'')+'|'+(r.t||''))},repaint:function(){$$('[data-slot]').forEach(function(e){e._sg=null});sched()},open:openP};
function init(){fab();paintAll();new MutationObserver(sched).observe(document.body,{childList:true,subtree:true})}
load().then(function(){if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',init);else init()});
})();
