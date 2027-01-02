import { ART, FILM_N, FILM_SCENES, filmFrame } from './museum-artwork.js';
import { CAMPAIGN_VERSION, DEFAULT, DEFAULT_DBP, THEMES, THANH, XIEM, XIEM_IDS } from './museum-data.js';
import { installWalk } from './museum-walk.js';

(async()=>{
'use strict';
let STATIC_DATA=null,DATA_LOAD_ERROR=null,DATA_FILE_HANDLE=null;
const seedElement=document.querySelector('#seed');
if(seedElement&&seedElement.textContent.trim()!=='null'){
  try{STATIC_DATA=JSON.parse(seedElement.textContent)}
  catch(error){DATA_LOAD_ERROR=error;console.error('Không đọc được dữ liệu nhúng trong trang HTML.',error)}
}else if(location.protocol==='http:'||location.protocol==='https:'){
  try{
    const response=await fetch(new URL('museum-data.json',location.href),{cache:'no-store'});
    if(!response.ok)throw new Error(`HTTP ${response.status}`);
    STATIC_DATA=await response.json();
    if(!STATIC_DATA||!Array.isArray(STATIC_DATA.items))throw new Error('File JSON không có danh sách items hợp lệ.');
    if(seedElement)seedElement.textContent=JSON.stringify(STATIC_DATA).replace(/</g,'\\u003c');
  }catch(error){DATA_LOAD_ERROR=error;console.error('Không tải được museum-data.json.',error)}
}
const SRC='<!DOCTYPE html>\n'+document.documentElement.outerHTML; // bản gốc để xuất file HTML chia sẻ
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const lines=s=>String(s||'').split(/\n+/).map(x=>x.trim()).filter(Boolean);
const uid=()=>'i'+Math.random().toString(36).slice(2,9);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const clone=o=>JSON.parse(JSON.stringify(o));
function projectAssetPath(value,folder){
  let path=String(value||'').trim().replace(/\\/g,'/').replace(/^(?:\.\/)+/,'');
  if(!path)return '';
  if(/^(?:[a-z][a-z0-9+.-]*:|\/|\\\\)/i.test(path)||/[?#]/.test(path)||path.split('/').some(part=>!part||part==='.'||part==='..'))throw new Error('Hãy nhập đường dẫn tương đối nằm trong thư mục dự án.');
  if(!path.startsWith(`${folder}/`))path=`${folder}/${path}`;
  return path;
}
function assetHref(path){
  if(/^data:/i.test(String(path||'')))return path;
  return String(path||'').split('/').map(encodeURIComponent).join('/');
}

const TYPES={
  tranh:{label:'Tranh',wing:'Phòng tranh',icon:'🖼'},
  sahinh:{label:'Sa hình',wing:'Phòng chiếu phim',icon:'🎬'},
  daocu:{label:'Đạo cụ',wing:'Phòng đạo cụ',icon:'🎖'},
  anh:{label:'Ảnh',wing:'Phòng ảnh tư liệu',icon:'📷'},
  tailieu:{label:'Tư liệu',wing:'Phòng tư liệu',icon:'📜'},
  tulieuanh:{label:'Ảnh tư liệu',wing:'Phòng tư liệu',icon:'🖼'},
  dohoa:{label:'Đồ họa phân tích',wing:'Phòng phân tích',icon:'📊'},
  phim:{label:'Phim sa hình',wing:'Phòng chiếu phim',icon:'🎬'}
};
const ORDER=['tranh','tailieu','tulieuanh','anh','dohoa','sahinh','phim','daocu'];
const FX=[['curtain','Màn nhung'],['iris','Mở vòng tròn'],['fade','Mờ dần'],['wipe','Lật trang'],['random','Ngẫu nhiên']];
const MAX_GALLERY_IMAGES=9;
const MAX_DOCUMENT_IMAGES=3;  // bàn trái phòng tư liệu: 3 ảnh tư liệu (tulieuanh)
const MAX_DOCUMENT_SETS=6;    // bàn phải phòng tư liệu: 6 tư liệu chữ (tailieu)
const VIDEO_POSITIONS=[
  {id:'bentrai-1',wall:'xiem',label:'Bên trái · vị trí 1 (gần cửa)'},
  {id:'bentrai-2',wall:'xiem',label:'Bên trái · vị trí 2'},
  {id:'bentrai-3',wall:'xiem',label:'Bên trái · vị trí 3 (cuối phòng)'},
  {id:'benphai-1',wall:'thanh',label:'Bên phải · vị trí 1 (gần cửa)'},
  {id:'benphai-2',wall:'thanh',label:'Bên phải · vị trí 2'},
  {id:'benphai-3',wall:'thanh',label:'Bên phải · vị trí 3 (cuối phòng)'}
];
// Bốn hiện vật xếp đều trong phòng; giữ khoảng cách bằng nhau và nằm trong giới hạn phòng.
// Thứ tự: bia tiến sĩ · luật Hồng Đức · súng thần công · tiền giấy nhà Hồ.
// Đổi vị trí/giãn cách chỉ cần sửa mảng này (giữ nguyên 4 phần tử, tăng dần).
const ARTIFACT_ROW_X=[10.5,16.5,22.5,28.5];
// position/rotation theo [x,y,z]; tọa độ tính bằng mét, góc bằng radian; height là chiều cao fit trước scale.
const MODEL_DISPLAY_CONFIG={
  statues:[
    {id:'tuong-minh-mang',path:'models/tuong-minh-mang.glb',title:'Tượng Minh Mạng',subtitle:'TRIỀU NGUYỄN',position:[15,1.63,-3.55],rotation:[0,0,0],height:2.7,scale:1,labelFacing:1},
    {id:'tuong-le-thanh-tong',path:'models/tuong-le-thanh-tong.glb',title:'Tượng Lê Thánh Tông',subtitle:'NHÀ LÊ SƠ',position:[20,1.63,-3.55],rotation:[0,0,0],height:2.7,scale:1,labelFacing:1},
    {id:'tuong-ho-quy-ly',path:'models/tuong-ho-quy-ly.glb',title:'Tượng Hồ Quý Ly',subtitle:'NHÀ HỒ',position:[25,1.63,-3.55],rotation:[0,0,0],height:2.7,scale:1,labelFacing:1}
  ],
  artifacts:[
    {id:'bia-tien-si',path:'models/bia-tien-si.glb',title:'Bia tiến sĩ',subtitle:'VĂN MIẾU - QUỐC TỬ GIÁM',position:[ARTIFACT_ROW_X[0],1.63,3.55],rotation:[0,Math.PI,0],height:2,scale:.75,labelFacing:-1},
    {id:'luat-hong-duc',path:'models/luat-hong-duc.glb',title:'Luật Hồng Đức',subtitle:'THỜI LÊ THÁNH TÔNG',position:[ARTIFACT_ROW_X[1],1.63,3.55],rotation:[0,Math.PI,0],height:1.05,scale:1,labelFacing:-1},
    {id:'sung-than-co',path:'models/sung-than-co.glb',title:'Súng thần cơ',subtitle:'VŨ KHÍ THỜI NHÀ HỒ',position:[ARTIFACT_ROW_X[2],1.63,3.55],rotation:[0,Math.PI,0],height:1.4,scale:.9,labelFacing:-1},
    {id:'tien-giay-nha-ho',path:'models/tien-giay-nha-ho.glb',title:'Tiền giấy nhà Hồ',subtitle:'THÔNG BẢO HỘI SAO · 1396',position:[ARTIFACT_ROW_X[3],1.63,3.55],rotation:[0,Math.PI,0],height:.9,scale:1,labelFacing:-1}
  ]
};
const GALLERY_SLOTS=[
  {id:'xiem-1',wall:'xiem',label:'Tường phía Xiêm · vị trí 1',position:[-18,2.5,-5.72],yaw:0},
  {id:'xiem-2',wall:'xiem',label:'Tường phía Xiêm · vị trí 2',position:[-14,2.5,-5.72],yaw:0},
  {id:'xiem-3',wall:'xiem',label:'Tường phía Xiêm · vị trí 3',position:[-10,2.5,-5.72],yaw:0},
  {id:'xiem-4',wall:'xiem',label:'Tường đối diện lối vào · vị trí 1',position:[-19.65,2.5,-3.2],yaw:Math.PI/2},
  {id:'gallery-entry-3',wall:'xiem',label:'Tường đối diện lối vào · vị trí 2',position:[-19.65,2.5,0],yaw:Math.PI/2},
  {id:'thanh-1',wall:'thanh',label:'Tường phía Thanh · vị trí 1',position:[-18,2.5,5.72],yaw:Math.PI},
  {id:'thanh-2',wall:'thanh',label:'Tường phía Thanh · vị trí 2',position:[-14,2.5,5.72],yaw:Math.PI},
  {id:'thanh-3',wall:'thanh',label:'Tường phía Thanh · vị trí 3',position:[-10,2.5,5.72],yaw:Math.PI},
  {id:'thanh-4',wall:'thanh',label:'Tường đối diện lối vào · vị trí 3',position:[-19.65,2.5,3.2],yaw:Math.PI/2}
];
const isGalleryImage=item=>['tranh','anh','dohoa'].includes(item?.type);
// Ảnh tư liệu nằm trên bàn trưng bày của phòng tư liệu, tách khỏi 9 vị trí treo tường ở phòng ảnh.
const isDocumentImage=item=>item?.type==='tulieuanh';
function firstAvailableGallerySlot(items,preferredWall='xiem'){
  const occupied=new Set(items.filter(isGalleryImage).map(item=>item.gallerySlot).filter(Boolean));
  return GALLERY_SLOTS.find(slot=>slot.wall===preferredWall&&!occupied.has(slot.id))
    ||GALLERY_SLOTS.find(slot=>!occupied.has(slot.id))
    ||null;
}

/* ====================== LƯU TRỮ ====================== */
let SEED=STATIC_DATA;
function norm(d){
  const base=clone(DEFAULT);
  d.meta=Object.assign({},base.meta,d.meta||{});
  d.settings=Object.assign({},base.settings,d.settings||{});
  d.resources=Array.isArray(d.resources)?d.resources:[];
  d.videos=Array.isArray(d.videos)?d.videos:[];
  d.items=(d.items||[]).map(it=>Object.assign({id:uid(),type:'tranh',title:'',date:'',origin:'',detail:'',script:'',question:'',img:'',art:'',text:'',phases:'',hotspots:'',inTour:true,gallerySlot:''},it));
  const usedSlots=new Set();
  d.items.filter(isGalleryImage).forEach(item=>{
    const assigned=GALLERY_SLOTS.find(slot=>slot.id===item.gallerySlot&&!usedSlots.has(slot.id))
      ||GALLERY_SLOTS.find(slot=>slot.wall===(item.campaign==='thanh'?'thanh':'xiem')&&!usedSlots.has(slot.id))
      ||GALLERY_SLOTS.find(slot=>!usedSlots.has(slot.id));
    item.gallerySlot=assigned?.id||'';
    if(assigned)usedSlots.add(assigned.id);
  });
  return d;
}
function load(){
  const d=clone(SEED||DEFAULT);
  if(d.campaignVersion!==CAMPAIGN_VERSION&&d.items.some(item=>XIEM_IDS.has(item.id))){
    d.items=d.items.map(item=>Object.assign({campaign:'xiem'},item));
    const existing=new Set(d.items.map(item=>item.id));
    d.items.push(...THANH.items.filter(item=>!existing.has(item.id)));
    d.meta=Object.assign({},d.meta,{war:DEFAULT.meta.war,subtitle:DEFAULT.meta.subtitle,welcome:DEFAULT.meta.welcome,outro:DEFAULT.meta.outro});
  }
  d.campaignVersion=CAMPAIGN_VERSION;
  return norm(d);
}
let S=load(), saveT=null,saveChain=Promise.resolve();
let dataDirty=false;
function markDataDirty(){
  dataDirty=true;
  const status=$('#saveStatus');if(status)status.textContent='Thay đổi chưa lưu';
}
async function writeDataFile(handle,requestPermission=false){
  let permission=await handle.queryPermission({mode:'readwrite'});
  if(permission!=='granted'&&requestPermission)permission=await handle.requestPermission({mode:'readwrite'});
  if(permission!=='granted')throw new Error('Trình duyệt chưa cấp quyền ghi file museum-data.json.');
  const serialized=JSON.stringify(S,null,2);
  const writable=await handle.createWritable();
  try{await writable.write(serialized);await writable.close()}
  catch(error){await writable.abort();throw error}
  dataDirty=false;
  const status=$('#saveStatus');if(status)status.textContent='Đã lưu vào museum-data.json';
}
function save(){
  markDataDirty();
  if(!DATA_FILE_HANDLE)return;
  clearTimeout(saveT);
  saveT=setTimeout(()=>{
    const handle=DATA_FILE_HANDLE;
    saveChain=saveChain.catch(()=>{}).then(()=>writeDataFile(handle)).catch(error=>{
      console.error('Không thể tự lưu museum-data.json.',error);
      toast(`Không tự lưu được JSON: ${error.message} Hãy bấm “Lưu ngay”.`);
    });
  },500);
}
async function saveNow(){
  clearTimeout(saveT);
  const button=$('#saveNow');if(button){button.disabled=true;button.textContent='Đang lưu…'}
  try{
    if(DATA_FILE_HANDLE){
      const handle=DATA_FILE_HANDLE;
      saveChain=saveChain.catch(()=>{}).then(()=>writeDataFile(handle,true));
      await saveChain;
      toast('Đã lưu thành công vào museum-data.json.');
    }else if(window.showSaveFilePicker){
      DATA_FILE_HANDLE=await window.showSaveFilePicker({suggestedName:'museum-data.json',types:[{description:'JSON',accept:{'application/json':['.json']}}]});
      await writeDataFile(DATA_FILE_HANDLE,true);
      toast('Đã lưu thành công vào museum-data.json. Các lần sửa sau sẽ tự lưu vào file này.');
    }else{
      download('museum-data.json',JSON.stringify(S,null,2),'application/json');
      dataDirty=false;const status=$('#saveStatus');if(status)status.textContent='Đã tải museum-data.json';
      toast('Đã tải museum-data.json. Hãy thay file cũ trong thư mục dự án bằng file vừa tải.');
    }
    return true;
  }catch(error){
    if(error.name!=='AbortError'){console.error('Không lưu được museum-data.json.',error);toast(`Lưu JSON thất bại: ${error.message}`)}
    return false;
  }
  finally{if(button){button.disabled=false;button.textContent='💾 Lưu ngay'}}
}
function queueSave(){clearTimeout(saveT);saveT=setTimeout(save,350)}

/* ====================== TIỆN ÍCH GIAO DIỆN ====================== */
let toastT;
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('show'),4200)}
let UQ=0;
const uniq=svg=>{const n=++UQ;return svg.replace(/id="([\w-]+)"/g,'id="$1_'+n+'"').replace(/url\(#([\w-]+)\)/g,'url(#$1_'+n+')')};
const artHTML=it=>{
  if(it.img)return `<img src="${esc(assetHref(it.img))}" alt="${esc(it.title)}" draggable="false">`;
  if(it.art&&ART[it.art])return uniq(ART[it.art]());
  return `<div class="noart">${TYPES[it.type]?TYPES[it.type].icon:'🏛'}</div>`;
};
const thumb=it=>{
  if(it.type==='tailieu'&&!it.img&&!it.art){
    const body=lines(it.text).slice(0,3).join(' ').slice(0,180);
    return `<div class="paper-thumb"><b>${esc(it.title)}</b>${esc(body)}…</div>`;
  }
  return `<div class="art">${artHTML(it)}</div>`;
};
function parseHot(s){
  return lines(s).map(l=>{const p=l.split('|').map(x=>x.trim());return{x:parseFloat(p[0]),y:parseFloat(p[1]),phase:parseInt(p[2],10)||0,name:p[3]||'',desc:p.slice(4).join(' | ')}}).filter(h=>!isNaN(h.x)&&!isNaN(h.y));
}
function applyMeta(){
  const m=S.meta;
  document.title=`${m.title} - ${m.war}`;
  $('#brandTxt').textContent=m.title;
  $('#entryEye').textContent=m.title;$('#entryTitle').textContent=m.war;$('#entrySub').textContent=m.subtitle;
  $('#hallEye').textContent=m.title;$('#hallWar').textContent=m.war;$('#hallSub').textContent=m.subtitle;
  $('#fxSel').value=S.settings.transition;
  $('#voiceBtn').textContent=S.settings.voice?'🔊 Giọng đọc: Bật':'🔇 Giọng đọc: Tắt';
}

/* ====================== CHUYỂN CẢNH ====================== */
async function transition(cb,origin){
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let type=S.settings.transition||'curtain';
  if(type==='random')type=['curtain','iris','fade','wipe'][Math.floor(Math.random()*4)];
  if(reduce)type='fade';
  const fx=$('#fx');fx.hidden=false;
  const D=reduce?200:720, ease='cubic-bezier(.76,0,.24,1)';
  const anim=(el,kf,d=D)=>el.animate(kf,{duration:d,easing:ease,fill:'forwards'}).finished;
  if(type==='curtain'){
    fx.innerHTML='<div class="curtain l"></div><div class="curtain r"></div>';
    const [l,r]=fx.children;
    await Promise.all([anim(l,[{transform:'translateX(-101%)'},{transform:'translateX(0)'}]),anim(r,[{transform:'translateX(101%)'},{transform:'translateX(0)'}])]);
    await cb();await sleep(160);
    await Promise.all([anim(l,[{transform:'translateX(0)'},{transform:'translateX(-101%)'}]),anim(r,[{transform:'translateX(0)'},{transform:'translateX(101%)'}])]);
  }else if(type==='iris'){
    fx.innerHTML='<div class="iris"></div>';const el=fx.firstChild;
    const ox=origin&&origin.x!=null?origin.x:innerWidth/2, oy=origin&&origin.y!=null?origin.y:innerHeight/2, R=Math.hypot(innerWidth,innerHeight);
    await anim(el,[{clipPath:`circle(0px at ${ox}px ${oy}px)`},{clipPath:`circle(${R}px at ${ox}px ${oy}px)`}],D*1.1);
    await cb();await sleep(120);
    await anim(el,[{opacity:1},{opacity:0}],D*.8);
  }else if(type==='wipe'){
    fx.innerHTML='<div class="wipe"></div>';const el=fx.firstChild;
    await anim(el,[{transform:'translateX(-101%)'},{transform:'translateX(0)'}]);
    await cb();await sleep(120);
    await anim(el,[{transform:'translateX(0)'},{transform:'translateX(101%)'}]);
  }else{
    fx.innerHTML='<div class="fadeb"></div>';const el=fx.firstChild;
    await anim(el,[{opacity:0},{opacity:1}],D*.7);
    await cb();await sleep(100);
    await anim(el,[{opacity:1},{opacity:0}],D*.8);
  }
  fx.hidden=true;fx.innerHTML='';
}

/* ====================== ĐIỀU HƯỚNG ====================== */
let cur={view:'entry',id:null}, busy=false, hallFilter='all';
function setView(view,id){
  filmStop();
  cur={view,id:id||null};
  document.body.dataset.view=view;
  $$('.view').forEach(v=>v.classList.toggle('active',v.id===view));
  if(view==='hall')renderHall();
  if(view==='room'){const it=S.items.find(i=>i.id===id);if(it)renderRoom(it);else{setView('hall');return}}
  $('#'+cur.view).scrollTop=0;
}
async function nav(view,id,origin){
  if(busy)return false;
  busy=true;
  try{await transition(()=>setView(view,id),origin)}finally{busy=false}
  return true;
}
function userNav(view,id,origin){
  if(busy)return;
  if(T.on)endTour();else stopNarration();
  return nav(view,id,origin);
}
function stepRoom(d){
  if(T.on){tourGo(T.idx+d);return}
  const i=S.items.findIndex(x=>x.id===cur.id);if(i<0||!S.items.length)return;
  userNav('room',S.items[(i+d+S.items.length)%S.items.length].id);
}

/* ====================== SẢNH CHÍNH ====================== */
const exhibitHTML=it=>`<button class="exhibit t-${it.type}" data-id="${esc(it.id)}" aria-label="Xem ${esc(it.title)}"><div class="piece">${thumb(it)}</div><div class="plaque"><b>${esc(it.title)}</b>${it.date?`<span>${esc(it.date)}</span>`:''}</div></button>`;
function renderHall(){
  const present=ORDER.filter(t=>S.items.some(i=>i.type===t));
  if(hallFilter!=='all'&&!present.includes(hallFilter))hallFilter='all';
  $('#chips').innerHTML=present.length>1?`<button class="chip ${hallFilter==='all'?'on':''}" data-f="all">Tất cả (${S.items.length})</button>`+present.map(t=>`<button class="chip ${hallFilter===t?'on':''}" data-f="${t}">${TYPES[t].icon} ${TYPES[t].label}</button>`).join(''):'';
  const wings=[];
  ORDER.filter(t=>hallFilter==='all'||hallFilter===t).forEach(t=>{
    const arr=S.items.filter(i=>i.type===t);if(!arr.length)return;
    const wing=TYPES[t].wing,last=wings[wings.length-1];
    if(last&&last.wing===wing){last.items.push(...arr);if(!last.icon)last.icon=TYPES[t].icon}
    else wings.push({wing,icon:TYPES[t].icon,items:[...arr]});
  });
  const html=wings.map(w=>`<section class="wing"><h2><span>${w.icon}</span>${w.wing}</h2><div class="row">${w.items.map(exhibitHTML).join('')}</div></section>`).join('');
  $('#hallBody').innerHTML=html||'<p class="empty">Bảo tàng chưa có hiện vật nào. Bấm "Quản lý" để thêm tranh, sa hình, đạo cụ, ảnh hoặc tư liệu.</p>';
}

/* ====================== PHÒNG TRƯNG BÀY ====================== */
function stageHTML(it){
  switch(it.type){
    case 'tranh':return `<div class="bigframe" id="zoomable" title="Nhấn để phóng to"><div class="art">${artHTML(it)}</div></div><p class="hint">Nhấn vào tranh để phóng to</p>`;
    case 'dohoa':return `<div class="dgframe" id="zoomable" title="Nhấn để phóng to"><div class="art">${artHTML(it)}</div></div><p class="hint">Nhấn vào đồ họa để phóng to</p>`;
    case 'anh':case 'tulieuanh':return `<figure class="photo" id="photo"><div class="art">${artHTML(it)}</div><figcaption>${esc(it.title)}</figcaption></figure><button class="chip" id="toneBtn">Xem ảnh màu gốc</button>`;
    case 'tailieu':{
      let body=lines(it.text);if(!body.length&&!it.img)body=lines(it.detail);
      const files=(S.resources||[]).map((file,index)=>`<div class="resource-file"><span class="resource-file-type">📄</span><span class="resource-file-name">${esc(file.name)}<small>${esc(file.type||'Tài liệu')}</small></span><button type="button" class="btn resource-download-btn" data-resource-index="${index}">⬇ Tải xuống</button></div>`).join('');
      return `<article class="paper"><span class="stamp">Tư liệu</span><h3>${esc(it.title)}</h3>${it.img?`<div class="art">${artHTML(it)}</div>`:''}${body.map((p,i)=>`<p style="animation-delay:${(.3+i*.4).toFixed(2)}s">${esc(p)}</p>`).join('')}<section class="resource-wall"><strong>TÀI LIỆU CÓ THỂ TẢI</strong><div id="resource-file-list" class="resource-file-list">${files||'<p class="resource-empty">Chưa có tài liệu trong kho.</p>'}</div></section></article>`;
    }
    case 'daocu':return `<div class="obj" id="obj"><div class="art">${artHTML(it)}</div></div><p class="hint">Di chuyển chuột (hoặc chạm) trên màn hình để xoay nhẹ hiện vật</p>`;
    case 'phim':return `<div class="film"><div class="screen" id="screen"></div><div class="filmbar"><button class="btn primary" id="fPlay">▶ Phát phim</button><input type="range" id="fSeek" min="0" max="${FILM_N*1000-1}" value="0" aria-label="Tua phim"><span class="small" id="fTime"></span></div><div class="scenecap" id="sceneCap"></div></div>`;
    case 'sahinh':{
      const ph=lines(it.phases),hs=parseHot(it.hotspots);
      return `<div class="mapwrap">${ph.length?`<div class="phases"><button class="chip on" data-ph="0">Toàn cảnh</button>${ph.map((p,i)=>`<button class="chip" data-ph="${i+1}">${esc(p)}</button>`).join('')}</div>`:''}<div class="mapbox"><div class="art">${artHTML(it)}</div>${hs.map((h,i)=>`<button class="hs" data-i="${i}" data-ph="${h.phase}" style="left:${h.x}%;top:${h.y}%" aria-label="${esc(h.name)}">${i+1}</button>`).join('')}</div><div class="note" id="note">${NOTE_HINT}</div></div>`;
    }
  }
  return '';
}
const NOTE_HINT='<p class="small">Bấm vào một điểm đánh số trên sa hình để xem chi tiết.</p>';
function renderRoom(it){
  filmStop();
  const r=$('#room');r.dataset.type=it.type;
  const det=lines(it.detail).map(p=>`<p>${esc(p)}</p>`).join('');
  r.innerHTML=`<div class="room-grid"><div class="stage" id="stage">${stageHTML(it)}</div>
  <aside class="info"><span class="badge">${TYPES[it.type].icon} ${TYPES[it.type].label}</span><h2>${esc(it.title)}</h2>
  <p class="meta">${esc([it.date,it.origin].filter(Boolean).join(' - '))}</p><div class="detail">${det}</div>
  ${it.question?`<div class="think"><b>Câu hỏi suy ngẫm</b><p>${esc(it.question)}</p></div>`:''}
  <div class="actions"><button class="btn primary" id="speakBtn">🔊 Nghe thuyết minh</button><button class="btn" id="prevBtn">‹ Hiện vật trước</button><button class="btn" id="nextBtn">Hiện vật sau ›</button><button class="btn" id="backBtn">Về sảnh chính</button></div></aside></div>`;
  if(it.type==='tailieu') bindResourceDownloads(r);
  if(it.type==='phim'){F.t=0;F.shown=-1;F.mode='idle';filmDraw()}
  updateSpeakBtn(false);
}
function bindResourceDownloads(room){
  const list=room.querySelector('#resource-file-list');
  if(!list)return;
  list.addEventListener('click',e=>{
    const btn=e.target.closest('[data-resource-index]');if(!btn)return;
    downloadSavedResource((S.resources||[])[Number(btn.dataset.resourceIndex)]);
  });
}
function setPhase(p){
  $$('.phases .chip').forEach(c=>c.classList.toggle('on',+c.dataset.ph===p));
  $$('.hs').forEach(b=>{const bp=+b.dataset.ph;b.classList.toggle('dim',p!==0&&bp!==0&&bp!==p)});
}
function activateHot(i){
  const it=S.items.find(x=>x.id===cur.id);if(!it)return;
  const h=parseHot(it.hotspots)[i],note=$('#note');if(!note)return;
  $$('.hs').forEach(b=>b.classList.toggle('on',+b.dataset.i===i));
  if(!h){note.innerHTML=NOTE_HINT;return}
  if(h.phase)setPhase(h.phase);
  note.innerHTML=`<b>${i+1}. ${esc(h.name)}</b><p>${esc(h.desc)}</p>`;
}
function openLightbox(it){
  const lb=$('#lightbox');lb.innerHTML=`<div class="lb-art">${artHTML(it)}</div>`;lb.hidden=false;
}

/* ====================== THUYẾT MINH TỰ ĐỘNG ====================== */
const T={on:false,paused:false,idx:-1,list:[],run:0,timer:null,t0:0,target:240,remChars:0,remLines:0,remItems:0,cps1:13};
const N={tok:0,t:null,speaking:false,warned:false};
const F={active:false,raf:0,t:0,si:0,s0:0,dur:1,mode:'idle',last:0,shown:-1};
const strip=s=>String(s).replace(/^\[\d+\]\s*/,'');
const narrLines=it=>{let ls=lines(it.script);if(!ls.length)ls=lines(it.detail).slice(0,2);return ls};
const hasSpeech=()=>'speechSynthesis' in window;
function showCaption(t){
  const c=$('#caption');$('#capText').textContent=t;c.classList.add('show');document.body.classList.add('cap-on');
  requestAnimationFrame(()=>document.documentElement.style.setProperty('--cap-h',c.offsetHeight+'px'));
}
function hideCaption(){
  $('#caption').classList.remove('show');document.body.classList.remove('cap-on');
  document.documentElement.style.setProperty('--cap-h','0px');
}
function viVoices(){try{return speechSynthesis.getVoices().filter(v=>/^vi/i.test(v.lang))}catch(e){return[]}}
function pickVoice(){
  const vs=viVoices();if(!vs.length)return null;
  if(S.settings.voiceName){const m=vs.find(v=>v.name===S.settings.voiceName);if(m)return m}
  const male=/nam\s?minh|\bmale\b|\bnam\b/i,fem=/hoai\s?my|hoài\s?my|linh|female|nữ|\bmai\b|\blan\b/i;
  return vs.find(v=>fem.test(v.name)&&!male.test(v.name))||vs.find(v=>!male.test(v.name))||vs[0];
}
function canVoice(){
  if(!S.settings.voice||!hasSpeech())return false;
  const all=speechSynthesis.getVoices();
  return all.length===0||viVoices().length>0;
}
function curRate(){
  if(!T.on||!T.target)return +S.settings.rate||1;
  const el=(performance.now()-T.t0)/1000;
  const rem=T.target-el-T.remItems*3.2-2-T.remLines*.45;
  const need=T.remChars/Math.max(25,rem)/T.cps1;
  return Math.min(1.45,Math.max(.85,need));
}
function updateSpeakBtn(on){
  N.speaking=on;
  const film=($('#room').dataset.type==='phim');
  const lab=film?(on?'⏹ Dừng phim':'▶ Phát phim'):(on?'⏹ Dừng thuyết minh':'🔊 Nghe thuyết minh');
  const b=$('#speakBtn'),f=$('#fPlay');
  if(b){b.hidden=T.on||film;b.textContent=lab}
  if(f){f.hidden=T.on;f.textContent=lab}
}
function stopNarration(keepCap){
  N.tok++;clearTimeout(N.t);clearTimeout(T.timer);
  try{if(hasSpeech())speechSynthesis.cancel()}catch(e){}
  if(!keepCap)hideCaption();
  updateSpeakBtn(false);
}
function narrate(ls,{onLine,onDone}={}){
  stopNarration(true);
  const my=N.tok;let i=0;updateSpeakBtn(true);
  if(S.settings.voice&&hasSpeech()&&!N.warned){
    const all=speechSynthesis.getVoices();
    if(all.length&&!all.some(v=>/^vi/i.test(v.lang))){N.warned=true;toast('Máy chưa có giọng tiếng Việt nên phần thuyết minh chỉ hiện phụ đề. Hãy dùng trình duyệt Microsoft Edge (giọng Hoài My) hoặc cài giọng vi-VN trong hệ điều hành.')}
  }
  const step=()=>{
    if(my!==N.tok)return;
    if(i>=ls.length){
      updateSpeakBtn(false);
      if(!T.on)setTimeout(()=>{if(N.tok===my)hideCaption()},2200);
      if(onDone)onDone();
      return;
    }
    const raw=ls[i],text=strip(raw),rate=curRate();
    const est=Math.max(1800,text.length/(T.cps1*rate)*1000);
    if(T.on){T.remChars=Math.max(0,T.remChars-text.length);T.remLines=Math.max(0,T.remLines-1)}
    const idx=i;i++;
    if(onLine)onLine(idx,raw,est);
    showCaption(text);
    let fired=false;
    const adv=d=>{if(fired||my!==N.tok)return;fired=true;clearTimeout(N.t);N.t=setTimeout(step,d)};
    if(canVoice()){
      try{
        const u=new SpeechSynthesisUtterance(text);u.lang='vi-VN';u.rate=rate;
        const v=pickVoice();if(v){u.voice=v;u.lang=v.lang}else u.pitch=1.1;
        const t0=performance.now();
        u.onend=()=>{const dt=(performance.now()-t0)/1000;if(dt>1.2)T.cps1=.6*T.cps1+.4*Math.min(30,Math.max(6,text.length/dt*rate));adv(450)};
        u.onerror=()=>adv(est);
        speechSynthesis.speak(u);
        clearTimeout(N.t);N.t=setTimeout(()=>adv(0),est*2.2+6000);
      }catch(e){adv(est)}
    }else adv(est);
  };
  step();
}
function narrateItem(it,onDone,from){
  from=from||0;
  const ls=narrLines(it).slice(from);
  const film=it.type==='phim';
  if(!ls.length){N.t=setTimeout(()=>onDone&&onDone(),2500);return}
  narrate(ls,{
    onLine:(i,raw,ms)=>{const m=raw.match(/^\[(\d+)\]/);if(m)activateHot(+m[1]-1);if(film)filmScene(from+i,ms)},
    onDone:()=>{if(film)filmEnd();if(onDone)onDone()}
  });
}
function togglePlay(it){
  if(N.speaking){stopNarration();if(it.type==='phim')filmStop();return}
  if(it.type==='phim'){const from=F.t>=FILM_N-.02?0:Math.floor(F.t);narrateItem(it,()=>{},from)}
  else narrateItem(it,()=>{});
}

/* ---------- Phim sa hình ---------- */
function updateSceneCap(){
  const sc=Math.min(FILM_N-1,Math.floor(F.t)),el=$('#sceneCap');if(!el)return;
  if(F.shown!==sc){F.shown=sc;const s=FILM_SCENES[sc];el.innerHTML=`<b>Cảnh ${sc+1}/${FILM_N}: ${esc(s.t)}</b><p>${esc(s.n)}</p>`}
  const tm=$('#fTime');if(tm)tm.textContent=`Cảnh ${sc+1}/${FILM_N}`;
}
function filmDraw(){
  const sc=$('#screen');if(!sc)return;
  sc.innerHTML=uniq(filmFrame(F.t));
  const sk=$('#fSeek');if(sk&&document.activeElement!==sk)sk.value=Math.round(F.t*1000);
  updateSceneCap();
}
function filmLoop(ts){
  if(!F.active)return;
  F.raf=requestAnimationFrame(filmLoop);
  if(ts-F.last<30)return;F.last=ts;
  if(F.mode==='play'){const p=Math.min(.995,(performance.now()-F.s0)/F.dur);F.t=F.si+p}
  filmDraw();
}
function filmStart(){F.active=true;cancelAnimationFrame(F.raf);F.raf=requestAnimationFrame(filmLoop)}
function filmStop(){F.active=false;cancelAnimationFrame(F.raf);F.mode='idle'}
function filmScene(i,ms){F.si=i;F.s0=performance.now();F.dur=ms;F.mode='play';if(!F.active)filmStart()}
function filmEnd(){F.mode='idle';F.t=FILM_N;filmDraw();filmStop()}

/* ====================== THAM QUAN TỰ ĐỘNG ====================== */
function tourTotals(from){
  let c=0,l=0;const add=a=>a.forEach(x=>{c+=strip(x).length;l++});
  if(from<0)add(lines(S.meta.welcome));
  T.list.slice(Math.max(0,from)).forEach(id=>{const it=S.items.find(i=>i.id===id);if(it)add(narrLines(it))});
  add(lines(S.meta.outro));T.remChars=c;T.remLines=l;
}
function setTourUI(){
  $('#tourIdle').hidden=T.on;$('#tourRun').hidden=!T.on;
  $('#tPause').textContent=T.paused?'▶ Tiếp tục':'⏸ Tạm dừng';
  $('#tProg').textContent=T.on&&T.idx>=0&&T.idx<T.list.length?`Hiện vật ${T.idx+1}/${T.list.length}`:'';
  updateSpeakBtn(N.speaking);
}
function endTour(){T.on=false;T.paused=false;T.run++;stopNarration();setTourUI()}
async function startTour(){
  if(T.on||busy)return;
  T.list=S.items.filter(i=>i.inTour!==false).map(i=>i.id);
  if(!T.list.length){toast('Chưa có hiện vật nào trong lộ trình tham quan. Hãy vào Quản lý để thêm hoặc đánh dấu hiện vật.');return}
  stopNarration();
  T.on=true;T.paused=false;T.idx=-1;T.cps1=13;
  T.target=Math.max(60,(+S.settings.tourMinutes||4)*60);T.t0=performance.now();
  tourTotals(-1);T.remItems=T.list.length;
  const my=++T.run;setTourUI();
  if(cur.view!=='hall'){const ok=await nav('hall');if(!ok){endTour();return}}
  if(!T.on||my!==T.run)return;
  const w=lines(S.meta.welcome);
  if(w.length)narrate(w,{onDone:()=>{if(T.on&&my===T.run&&!T.paused)T.timer=setTimeout(()=>tourGo(0),900)}});
  else tourGo(0);
}
async function tourGo(idx,resume){
  if(!T.on||busy)return;
  if(idx<0)idx=0;
  if(idx>=T.list.length){finishTour();return}
  stopNarration(true);T.paused=false;
  const my=++T.run;T.idx=idx;tourTotals(idx);T.remItems=T.list.length-idx;setTourUI();
  const it=S.items.find(i=>i.id===T.list[idx]);
  if(!it){tourGo(idx+1);return}
  if(!resume||cur.view!=='room'||cur.id!==it.id){const ok=await nav('room',it.id);if(!ok||!T.on||my!==T.run)return}
  T.remItems=T.list.length-idx-1;
  narrateItem(it,()=>{if(T.on&&my===T.run&&!T.paused)T.timer=setTimeout(()=>tourGo(idx+1),1000)});
}
async function finishTour(){
  const my=++T.run;stopNarration(true);T.idx=T.list.length;setTourUI();
  const o=lines(S.meta.outro);T.remChars=o.reduce((a,x)=>a+x.length,0);T.remLines=o.length;T.remItems=0;
  const ok=await nav('hall');if(!ok||!T.on||my!==T.run)return;
  if(o.length)narrate(o,{onDone:()=>{if(T.on&&my===T.run)setTimeout(()=>{if(T.on&&my===T.run)endTour()},2000)}});
  else{toast('Kết thúc buổi tham quan.');endTour()}
}
function tourPause(){
  if(!T.on)return;
  if(T.paused){T.paused=false;setTourUI();if(T.idx<0)tourGo(0);else tourGo(T.idx,true)}
  else{T.paused=true;T.run++;stopNarration();setTourUI()}
}

/* ====================== SỰ KIỆN CHÍNH ====================== */
$('#enterBtn').onclick=e=>userNav('hall',null,{x:e.clientX,y:e.clientY});
$('#entryTour').onclick=startTour;
$('#entryEd').onclick=openEditor;
$('#edBtn').onclick=openEditor;
$('#tourStart').onclick=startTour;
$('#tPause').onclick=tourPause;
$('#tNext').onclick=()=>tourGo(T.idx+1);
$('#tPrev').onclick=()=>tourGo(Math.max(0,T.idx-1));
$('#tStop').onclick=()=>{endTour();toast('Đã dừng tham quan tự động.')};
$('#brand').onclick=e=>{if(cur.view!=='hall')userNav('hall',null,{x:e.clientX,y:e.clientY})};
$('#fxSel').innerHTML=FX.map(([v,l])=>`<option value="${v}">${l}</option>`).join('');
$('#fxSel').onchange=e=>{S.settings.transition=e.target.value;save()};
$('#voiceBtn').onclick=()=>{
  S.settings.voice=!S.settings.voice;save();applyMeta();
  if(S.settings.voice){
    if(!('speechSynthesis' in window))toast('Trình duyệt này không hỗ trợ đọc giọng nói. Phần thuyết minh vẫn hiện dạng phụ đề.');
    else setTimeout(()=>{const vs=speechSynthesis.getVoices();if(vs.length&&!vs.some(v=>/^vi/i.test(v.lang)))toast('Máy chưa có giọng tiếng Việt. Hãy cài giọng vi-VN trong hệ điều hành hoặc tắt giọng đọc (chỉ dùng phụ đề).')},400);
  }else try{speechSynthesis.cancel()}catch(e){}
};
$('#chips').onclick=e=>{const b=e.target.closest('[data-f]');if(!b)return;hallFilter=b.dataset.f;renderHall()};
$('#hallBody').onclick=e=>{const b=e.target.closest('.exhibit');if(b)userNav('room',b.dataset.id,{x:e.clientX,y:e.clientY})};
$('#room').addEventListener('click',e=>{
  const it=S.items.find(x=>x.id===cur.id);if(!it)return;
  if(e.target.closest('#zoomable'))openLightbox(it);
  else if(e.target.closest('#toneBtn')){const p=$('#photo');p.classList.toggle('color');e.target.textContent=p.classList.contains('color')?'Xem ảnh tông cổ điển':'Xem ảnh màu gốc'}
  else if(e.target.closest('.hs'))activateHot(+e.target.closest('.hs').dataset.i);
  else if(e.target.closest('[data-ph]'))setPhase(+e.target.closest('[data-ph]').dataset.ph);
  else if(e.target.closest('#speakBtn')||e.target.closest('#fPlay'))togglePlay(it);
  else if(e.target.closest('#prevBtn'))stepRoom(-1);
  else if(e.target.closest('#nextBtn'))stepRoom(1);
  else if(e.target.closest('#backBtn'))userNav('hall',null,{x:e.clientX,y:e.clientY});
});
$('#room').addEventListener('input',e=>{
  if(e.target.id==='fSeek'){stopNarration();filmStop();F.mode='idle';F.t=e.target.value/1000;filmDraw()}
});
$('#room').addEventListener('pointermove',e=>{
  const o=$('#obj');if(!o)return;
  const b=$('#stage').getBoundingClientRect();
  o.style.setProperty('--ry',(((e.clientX-b.left)/b.width-.5)*34).toFixed(1)+'deg');
  o.style.setProperty('--rx',((.5-(e.clientY-b.top)/b.height)*16).toFixed(1)+'deg');
});
$('#lightbox').onclick=()=>{$('#lightbox').hidden=true};
document.addEventListener('keydown',e=>{
  if(!$('#editor').hidden){if(e.key==='Escape')closeEditor();return}
  if(!$('#lightbox').hidden){if(e.key==='Escape')$('#lightbox').hidden=true;return}
  if(cur.view==='room'){
    if(e.key==='Escape')userNav('hall');
    else if(e.key==='ArrowRight')stepRoom(1);
    else if(e.key==='ArrowLeft')stepRoom(-1);
  }
});

/* ====================== TRÌNH QUẢN LÝ ====================== */
const ed={tab:'items',id:null};
function openEditor(){
  if(T.on&&!T.paused)tourPause();
  ed.tab='items';ed.id=S.items[0]?S.items[0].id:null;
  $('#editor').hidden=false;renderEd();
}
function closeEditor(){
  save();$('#editor').hidden=true;applyMeta();
  if(cur.view==='hall')renderHall();
  else if(cur.view==='room'){const it=S.items.find(i=>i.id===cur.id);if(it)renderRoom(it);else setView('hall')}
}
$('#edClose').onclick=closeEditor;
$('#saveNow').onclick=saveNow;
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='s'){e.preventDefault();saveNow();}});
$$('.tabs button').forEach(b=>b.onclick=()=>{ed.tab=b.dataset.tab;renderEd()});

function renderEd(){
  $$('.tabs button').forEach(b=>b.classList.toggle('on',b.dataset.tab===ed.tab));
  const b=$('#edBody'),old=$('.ed-form',b),st=old?old.scrollTop:0;
  b.innerHTML=ed.tab==='items'?edItems():ed.tab==='museum'?edMuseum():ed.tab==='resources'?edResources():edData();
  const f=$('.ed-form',b);if(f)f.scrollTop=st;
}
function edItems(){
  const it=S.items.find(i=>i.id===ed.id);
  const list=S.items.map(x=>`<li class="${x.id===ed.id?'on':''}" data-id="${esc(x.id)}"><span>${TYPES[x.type].icon}</span><span class="nm">${esc(x.title||'(chưa đặt tên)')}</span><span class="ctl"><button data-act="up" title="Lên trên">↑</button><button data-act="down" title="Xuống dưới">↓</button><button data-act="del" title="Xoá">🗑</button></span></li>`).join('');
  const galleryItems=S.items.filter(isGalleryImage),hungCount=galleryItems.filter(item=>GALLERY_SLOTS.some(slot=>slot.id===item.gallerySlot)).length,unhungCount=galleryItems.length-hungCount;
  const galleryStatus=`Ảnh đang treo: ${hungCount}/${MAX_GALLERY_IMAGES}${unhungCount?` · ${unhungCount} ảnh chưa treo`:''}. Tối đa ${MAX_GALLERY_IMAGES} vị trí treo.`;
  const documentImageStatus=`Bàn phòng tư liệu: ảnh ${S.items.filter(isDocumentImage).length}/${MAX_DOCUMENT_IMAGES} · chữ ${S.items.filter(it=>it.type==='tailieu').length}/${MAX_DOCUMENT_SETS}.`;
  return `<div class="ed-split"><div class="ed-list"><button class="btn primary" id="addItem">+ Thêm hiện vật</button><p class="small" style="margin-top:10px">${galleryStatus}</p><p class="small">${documentImageStatus}</p><p class="small">Thứ tự trong danh sách cũng là thứ tự khi tham quan tự động. Mọi chỉnh sửa được lưu ngay.</p><ul>${list||'<li class="small">Chưa có hiện vật.</li>'}</ul></div><div class="ed-form" id="edForm">${it?formHTML(it):'<p class="small">Chọn một hiện vật bên trái để sửa, hoặc bấm "Thêm hiện vật".</p>'}</div></div>`;
}
function formHTML(it){
  const isMap=it.type==='sahinh',isDoc=it.type==='tailieu',isDocImage=isDocumentImage(it),isGallery=isGalleryImage(it),hs=parseHot(it.hotspots);
  const galleryItems=S.items.filter(isGalleryImage),hungCount=galleryItems.filter(item=>GALLERY_SLOTS.some(slot=>slot.id===item.gallerySlot)).length;
  const takenSlots=new Set(S.items.filter(item=>item.id!==it.id&&isGalleryImage(item)).map(item=>item.gallerySlot).filter(Boolean));
  const galleryPosition=isGallery?`<div class="fld"><label>Vị trí treo trong phòng hình ảnh (${hungCount}/${MAX_GALLERY_IMAGES} vị trí đang dùng)</label><select data-k="gallerySlot"><option value="" ${it.gallerySlot?'':'selected'}>Chọn vị trí treo ảnh</option>${GALLERY_SLOTS.map(slot=>`<option value="${slot.id}" ${it.gallerySlot===slot.id?'selected':''} ${takenSlots.has(slot.id)?'disabled':''}>${esc(slot.label)}${takenSlots.has(slot.id)?' · đã có ảnh':''}</option>`).join('')}</select><p class="small">Mỗi vị trí chỉ treo một ảnh. Có tối đa ${MAX_GALLERY_IMAGES} vị trí, chia đều trên hai tường đối diện.${!it.gallerySlot?' Ảnh này chưa được treo; chọn một vị trí còn trống.':''}</p></div>`:'';
  const prev=isMap
    ?`<div class="hotpick" id="hotpick"><div class="art">${artHTML(it)}</div>${hs.map((h,i)=>`<span class="dot" style="left:${h.x}%;top:${h.y}%">${i+1}</span>`).join('')}</div><p class="small">Nhấn vào sa hình để thêm một điểm chú thích tại vị trí đó.</p>`
    :`<div class="imgprev">${thumb(it)}</div>`;
  return `
  <div class="row2">
    <div class="fld"><label>Loại hiện vật</label><select data-k="type">${ORDER.filter(t=>t!=='phim'||it.type==='phim').map(t=>`<option value="${t}" ${it.type===t?'selected':''}>${TYPES[t].icon} ${TYPES[t].label}</option>`).join('')}</select></div>
    <div class="fld"><label>Tên hiện vật</label><input type="text" data-k="title" value="${esc(it.title)}"></div>
  </div>
  <div class="row2">
    <div class="fld"><label>Niên đại hoặc thời gian</label><input type="text" data-k="date" value="${esc(it.date)}"></div>
    <div class="fld"><label>Xuất xứ hoặc nguồn tư liệu</label><input type="text" data-k="origin" value="${esc(it.origin)}"></div>
  </div>
  ${it.type==='phim'?'<div class="help">Phim sa hình dựng sẵn. Bạn có thể sửa tên, mô tả và kịch bản: mỗi dòng kịch bản ứng với một cảnh (6 cảnh).</div>':''}<div class="fld" ${it.type==='phim'?'hidden':''}><label>Hình ảnh của hiện vật</label>
    <div class="imgrow"><div>${prev}</div>
      <div><label for="imgPath">Tên file ảnh trong thư mục dự án</label><input type="text" id="imgPath" value="${esc(/^data:/i.test(it.img||'')?'':it.img)}" placeholder="images/ten-anh.jpg"><p class="small" style="margin:8px 0">Chép ảnh vào thư mục images rồi nhập đường dẫn tương đối, ví dụ images/rach-gam.jpg. Không tải ảnh lên trình duyệt.</p>${it.img?'<button class="btn sm danger" id="imgDel">Bỏ ảnh khỏi hiện vật</button>':''}</div>
    </div></div>
  ${galleryPosition}
  ${isDocImage?`<div class="help">Đây là ảnh tư liệu trưng bày trên bàn bên trái của phòng tư liệu (3D). Ảnh này không chiếm vị trí treo tường ở phòng ảnh. Tối đa ${MAX_DOCUMENT_IMAGES} ảnh; hiện có ${S.items.filter(isDocumentImage).length}/${MAX_DOCUMENT_IMAGES} ảnh tư liệu.</div>`:''}
  ${isDoc?`<div class="help">Đây là tư liệu chữ trưng bày trên bàn bên phải của phòng tư liệu (3D), không kèm ảnh. Tối đa ${MAX_DOCUMENT_SETS} tập; hiện có ${S.items.filter(x=>x.type==='tailieu').length}/${MAX_DOCUMENT_SETS} tập hồ sơ.</div><div class="fld"><label>Nội dung tư liệu (mỗi dòng là một đoạn, hiện trên tờ giấy tư liệu)</label><textarea data-k="text" style="min-height:140px">${esc(it.text)}</textarea></div>`:''}
  <div class="fld"><label>Mô tả chi tiết (hiện ở khung thông tin bên phải, mỗi dòng là một đoạn)</label><textarea data-k="detail">${esc(it.detail)}</textarea></div>
  <div class="fld"><label>Kịch bản thuyết minh (mỗi dòng là một đoạn, hiện thành phụ đề và đọc to khi tham quan tự động)</label><textarea data-k="script" style="min-height:130px">${esc(it.script)}</textarea></div>
  <div class="fld"><label>Câu hỏi suy ngẫm cho học sinh (có thể để trống)</label><textarea data-k="question" style="min-height:60px">${esc(it.question)}</textarea></div>
  ${isMap?`<div class="fld"><label>Các đợt hoặc giai đoạn (mỗi dòng là một nút lọc trên sa hình, có thể để trống)</label><textarea data-k="phases" style="min-height:70px">${esc(it.phases)}</textarea></div>
  <div class="fld"><label>Điểm chú thích (mỗi dòng: x | y | số đợt | tên | mô tả)</label><textarea data-k="hotspots" style="min-height:150px">${esc(it.hotspots)}</textarea></div>
  <div class="help">x và y là vị trí theo phần trăm (0 đến 100). Cách nhanh nhất là nhấn trực tiếp lên sa hình ở trên để thêm dòng mới. Trong kịch bản thuyết minh, dòng bắt đầu bằng <b>[2]</b> sẽ làm nổi bật điểm chú thích số 2 khi dòng đó được đọc.</div>`:''}
  <div class="fld"><label><input type="checkbox" data-k="inTour" ${it.inTour!==false?'checked':''}> Đưa hiện vật này vào lộ trình tham quan tự động</label></div>`;
}
function viVoiceOptions(){
  const vs=viVoices();
  return `<option value="">Tự chọn giọng nữ tiếng Việt (khuyến nghị)</option>`+vs.map(v=>`<option value="${esc(v.name)}" ${S.settings.voiceName===v.name?'selected':''}>${esc(v.name)} (${esc(v.lang)})</option>`).join('');
}
function edMuseum(){
  const m=S.meta,s=S.settings,nv=viVoices().length;
  return `<div class="ed-pane" style="max-width:780px">
  <div class="fld"><label>Tên bảo tàng</label><input type="text" data-m="title" value="${esc(m.title)}"></div>
  <div class="fld"><label>Cuộc chiến tranh hoặc chủ đề (hiện làm tiêu đề lớn)</label><input type="text" data-m="war" value="${esc(m.war)}"></div>
  <div class="fld"><label>Dòng giới thiệu ngắn</label><input type="text" data-m="subtitle" value="${esc(m.subtitle)}"></div>
  <div class="fld"><label>Lời chào đầu buổi tham quan tự động (mỗi dòng là một đoạn)</label><textarea data-m="welcome">${esc(m.welcome)}</textarea></div>
  <div class="fld"><label>Lời kết cuối buổi tham quan (mỗi dòng là một đoạn)</label><textarea data-m="outro">${esc(m.outro)}</textarea></div>
  <div class="row2">
    <div class="fld"><label>Hiệu ứng chuyển cảnh</label><select data-s="transition">${FX.map(([v,l])=>`<option value="${v}" ${s.transition===v?'selected':''}>${l}</option>`).join('')}</select></div>
    <div class="fld"><label>Thời lượng tham quan tự động (phút)</label><input type="number" min="1" max="20" step="0.5" data-s="tourMinutes" value="${esc(s.tourMinutes)}"></div>
  </div>
  <div class="help">Khi tham quan tự động, phần mềm tự điều chỉnh tốc độ đọc để cả buổi dài xấp xỉ số phút bạn đặt (giới hạn tốc độ đọc từ chậm 0,85 đến nhanh 1,45 lần). Nếu nội dung quá dài so với thời lượng, buổi tham quan sẽ dài hơn một chút.</div>
  <div class="fld"><label><input type="checkbox" data-s="voice" ${s.voice?'checked':''}> Đọc to phần thuyết minh bằng giọng nói của trình duyệt</label></div>
  <div class="row2">
    <div class="fld"><label>Giọng đọc</label><select data-s="voiceName">${viVoiceOptions()}</select></div>
    <div class="fld"><label>Tốc độ đọc khi nghe riêng từng hiện vật: <span id="rateVal">${s.rate}</span></label><input type="range" min="0.7" max="1.3" step="0.1" data-s="rate" value="${s.rate}"></div>
  </div>
  <div class="fld"><button class="btn" id="voiceTest" style="justify-self:start">🔊 Nghe thử giọng</button></div>
  <div class="help">${nv?`Máy này có ${nv} giọng tiếng Việt. Phần mềm ưu tiên giọng nữ, giọng tiếng Việt chuẩn của hệ thống (thường là giọng Bắc). Nếu giọng chưa như ý, hãy chọn một giọng khác trong danh sách.`:'Chưa thấy giọng tiếng Việt nào trên máy này. Trên Microsoft Edge có giọng nữ "Microsoft HoaiMy" (vi-VN) rất tự nhiên; trên máy Mac và iPhone có giọng "Linh". Nếu chưa có giọng, phần thuyết minh vẫn hiện dạng phụ đề.'} Giọng đọc do trình duyệt và hệ điều hành cung cấp nên mỗi máy có thể khác nhau.</div>
  </div>`;
}
function edResources(){
  const files=S.resources||[];
  return `<div class="ed-pane" style="max-width:900px">
    <div class="card"><h3>Kho tài liệu tải xuống</h3>
      <p class="small">Chép tệp vào thư mục resources trong dự án, sau đó nhập đường dẫn. JSON chỉ lưu tên và đường dẫn tệp, không nhúng nội dung tệp.</p>
      <div class="row2"><div class="fld"><label for="resourcePath">Đường dẫn tệp</label><input type="text" id="resourcePath" placeholder="resources/tu-lieu.pdf"></div><div class="fld" style="align-self:end"><button class="btn primary" id="addResourcePath">＋ Thêm đường dẫn</button></div></div>
    </div>
    <div class="card"><h3>Danh sách tài liệu (${files.length})</h3>
      ${files.length?files.map((f,i)=>`<div class="resource-file"><span class="resource-file-type">📄</span><span class="resource-file-name" title="${esc(f.name)}">${esc(f.name)}<small>${esc(f.path||f.name)} · ${esc(f.type||'Tệp không xác định')}</small></span><button class="btn resource-download-btn" data-resource-admin-download="${i}">⬇ Tải thử</button><button class="btn danger" data-resource-admin-delete="${i}">🗑 Xoá</button></div>`).join(''):'<p class="resource-empty">Chưa có tài liệu. Chép tệp vào resources rồi thêm đường dẫn ở trên.</p>'}
    </div>
    <div class="card"><h3>Video cho phòng chiếu phim</h3>
      <p class="small">Chép video vào thư mục videos. Không tải video lên trình duyệt hoặc nhúng vào JSON.</p>
      <div class="row2"><div class="fld"><label>Chiến dịch hiển thị</label><select id="museumVideoCampaign"><option value="xiem">Kháng chiến chống quân Xiêm · Rạch Gầm – Xoài Mút</option><option value="thanh">Kháng chiến chống quân Thanh · Ngọc Hồi – Đống Đa</option></select></div>
      <div class="fld"><label for="videoPath">Đường dẫn video</label><input id="videoPath" type="text" placeholder="videos/bo-sung.mp4"></div></div>
      <button class="btn primary" id="addVideoPath">＋ Thêm đường dẫn video</button>
      <div class="small">Video đã tải lên (${(S.videos||[]).length})</div>
      ${(S.videos||[]).length?(S.videos||[]).map((v,i)=>{
        const taken=new Set((S.videos||[]).filter((other,index)=>index!==i).map(other=>other.position).filter(Boolean));
        return `<details class="video-info-editor"><summary>🎬 ${esc(v.title||v.name)} <span class="small">${esc(v.path||v.name)}</span></summary><div class="row2"><div class="fld"><label>Tiêu đề</label><input data-video-index="${i}" data-video-field="title" value="${esc(v.title||'')}"></div><div class="fld"><label>Niên đại</label><input data-video-index="${i}" data-video-field="date" value="${esc(v.date||'')}"></div></div><div class="fld"><label>Vị trí TV</label><select data-video-index="${i}" data-video-field="position"><option value="" ${v.position?'':'selected'}>Tự động theo chiến dịch và niên đại</option>${VIDEO_POSITIONS.map(position=>`<option value="${position.id}" ${v.position===position.id?'selected':''} ${taken.has(position.id)?'disabled':''}>${esc(position.label)}${taken.has(position.id)?' · đã có video':''}</option>`).join('')}</select><p class="small">Vị trí 1 bắt đầu gần cửa vào và tăng dần về cuối phòng. Có thể sửa vị trí tại đây hoặc trong museum-data.json.</p></div><div class="fld"><label>Mô tả</label><textarea rows="3" data-video-index="${i}" data-video-field="detail">${esc(v.detail||'')}</textarea></div><div class="fld"><label>Lời dẫn</label><textarea rows="3" data-video-index="${i}" data-video-field="script">${esc(v.script||'')}</textarea></div><div class="fld"><label>Câu hỏi</label><textarea rows="2" data-video-index="${i}" data-video-field="question">${esc(v.question||'')}</textarea></div><button class="btn danger" data-video-delete="${i}">🗑 Bỏ khỏi danh sách</button></details>`;
      }).join(''):'<p class="resource-empty">Chưa có video. Thêm đường dẫn video trong thư mục videos để đưa video lên các TV.</p>'}
    </div>
  </div>`;
}
function downloadSavedResource(resource){
  if(!resource)return;
  const source=resource.dataURL||resource.url||(resource.path&&assetHref(resource.path));
  if(!source){toast('Tài liệu chưa có đường dẫn tệp hợp lệ.');return}
  const a=document.createElement('a');a.href=source;a.download=resource.name||String(resource.path||'tai-lieu').split('/').pop();a.style.display='none';document.body.appendChild(a);a.click();a.remove();
}
function edData(){
  return `<div class="ed-pane"><div class="datagrid">
  <div class="help">Không còn lưu dữ liệu trong bộ nhớ trình duyệt. Khi chạy trên web, museum-data.json được đọc cạnh file HTML. Khi mở trực tiếp bằng file://, hãy mở JSON bằng nút bên dưới. Dùng “Lưu ngay” để chọn hoặc cập nhật file JSON; nếu trình duyệt không hỗ trợ ghi file, nút sẽ tải JSON xuống để thay vào thư mục dự án.</div>
  <div class="card"><h3>Kết nối file dữ liệu</h3><p class="small">Chọn museum-data.json trên máy để nạp nội dung và cho phép lưu thay đổi trực tiếp vào file đó (trình duyệt Chromium mới).</p><button class="btn" id="openDataFile">📂 Mở museum-data.json để chỉnh sửa</button></div>
  <div class="card"><h3>Chủ đề mẫu</h3><p class="small">Nạp một chủ đề dựng sẵn. Nội dung hiện tại sẽ bị thay thế, hãy sao lưu trước nếu cần.</p><div style="display:flex;gap:8px;flex-wrap:wrap">${THEMES.map(th=>`<button class="btn" data-theme="${th.id}">${esc(th.name)}</button>`).join('')}</div></div>
  <div class="card"><h3>Chia sẻ cho học sinh</h3><p class="small">Chép cả thư mục dự án, gồm HTML, CSS, các file JavaScript trong đó, museum-data.json, images, models, videos và resources. Giữ nguyên các thư mục media để mọi đường dẫn hoạt động. Để chạy online, triển khai toàn bộ thư mục này lên Vercel.</p><button class="btn primary" id="exportHtml">Tải file HTML kèm CSS/JS</button></div>
  <div class="card"><h3>Sao lưu dữ liệu</h3><p class="small">Xuất toàn bộ nội dung ra file .json để lưu hoặc chuyển sang máy khác. Khi nhập JSON, các đường dẫn media vẫn trỏ vào những file tương ứng trong thư mục dự án.</p><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn" id="exportJson">Xuất file sao lưu (.json)</button><label class="btn" style="cursor:pointer">Nhập file sao lưu<input type="file" id="importJson" accept=".json,application/json" hidden></label></div></div>
  <div class="card"><h3>Làm mới</h3><p class="small">Xoá sạch hiện vật để bắt đầu một bảo tàng trống cho chủ đề khác.</p><button class="btn danger" id="clearAll">Xoá hết hiện vật</button></div>
  </div></div>`;
}
function validMuseumData(data){
  if(!data||typeof data!=='object'||!Array.isArray(data.items))throw new Error('File JSON phải có thuộc tính items dạng danh sách.');
  return norm(data);
}
async function openDataFile(){
  if(!window.showOpenFilePicker){$('#importJson').click();toast('Trình duyệt chưa hỗ trợ kết nối file trực tiếp. Chọn JSON để nhập, rồi dùng Lưu ngay để tải file đã sửa.');return}
  try{
    const [handle]=await window.showOpenFilePicker({multiple:false,types:[{description:'Dữ liệu bảo tàng JSON',accept:{'application/json':['.json']}}]});
    const file=await handle.getFile(),data=validMuseumData(JSON.parse(await file.text()));
    if(!confirm('Mở file này sẽ thay toàn bộ nội dung hiện tại. Tiếp tục?'))return;
    S=data;DATA_FILE_HANDLE=handle;ed.id=S.items[0]?S.items[0].id:null;
    let permission=await handle.queryPermission({mode:'readwrite'});
    if(permission!=='granted')permission=await handle.requestPermission({mode:'readwrite'});
    if(permission!=='granted')DATA_FILE_HANDLE=null;
    dataDirty=false;
    applyMeta();renderEd();
    toast(permission==='granted'?'Đã mở file. Các thay đổi sẽ tự lưu vào museum-data.json.':'Đã nạp JSON ở chế độ chỉ đọc. Dùng Lưu ngay để cấp quyền ghi hoặc tải file mới.');
  }catch(error){
    if(error.name!=='AbortError'){console.error('Không thể mở museum-data.json.',error);toast(`Không mở được file JSON: ${error.message}`)}
  }
}
const slug=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/gi,'d').replace(/[^a-z0-9]+/gi,'-').replace(/^-|-$/g,'').toLowerCase()||'bao-tang-ao';
function download(name,text,type){
  const b=new Blob([text],{type}),a=document.createElement('a');
  a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();
  setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},600);
}
function downloadAsset(url){
  const a=document.createElement('a');a.href=url;a.download=new URL(url).pathname.split('/').pop();
  document.body.appendChild(a);a.click();a.remove();
}
const edBody=$('#edBody');
edBody.addEventListener('input',e=>{
  const t=e.target,k=t.dataset.k,m=t.dataset.m,s=t.dataset.s;
  if(t.dataset.videoField){
    if(t.dataset.videoField==='position')return;
    const video=(S.videos||[])[Number(t.dataset.videoIndex)];if(!video)return;
    video[t.dataset.videoField]=t.value;queueSave();return;
  }
  if(k){
    const it=S.items.find(i=>i.id===ed.id);if(!it)return;
    if(k==='type'){
      if(isDocumentImage({type:t.value})&&!isDocumentImage(it)&&S.items.filter(isDocumentImage).length>=MAX_DOCUMENT_IMAGES){
        t.value=it.type;toast(`Bàn ảnh tư liệu đã đạt giới hạn ${MAX_DOCUMENT_IMAGES} ảnh.`);return;
      }
      if(t.value==='tailieu'&&it.type!=='tailieu'&&S.items.filter(x=>x.type==='tailieu').length>=MAX_DOCUMENT_SETS){
        t.value=it.type;toast(`Bàn hồ sơ chữ đã đạt giới hạn ${MAX_DOCUMENT_SETS} tập.`);return;
      }
      if(isGalleryImage({type:t.value})&&!isGalleryImage(it)){
        if(S.items.filter(isGalleryImage).length>=MAX_GALLERY_IMAGES){
          t.value=it.type;toast(`Phòng hình ảnh đã đạt giới hạn ${MAX_GALLERY_IMAGES} ảnh.`);return;
        }
        const slot=firstAvailableGallerySlot(S.items.filter(item=>item.id!==it.id),it.campaign==='thanh'?'thanh':'xiem');
        if(!slot){t.value=it.type;toast('Không còn vị trí trống trong phòng hình ảnh.');return;}
        it.gallerySlot=slot.id;
      }
    }
    if(k==='gallerySlot'){
      const taken=S.items.some(item=>item.id!==it.id&&isGalleryImage(item)&&item.gallerySlot===t.value);
      if(!GALLERY_SLOTS.some(slot=>slot.id===t.value)||taken){t.value=it.gallerySlot||'';toast('Vị trí treo này đã được sử dụng hoặc không hợp lệ.');return;}
    }
    it[k]=t.type==='checkbox'?t.checked:t.value;
    if(k==='title'){const nm=$(`.ed-list li[data-id="${CSS.escape(ed.id)}"] .nm`);if(nm)nm.textContent=t.value||'(chưa đặt tên)'}
    queueSave();
  }else if(m){S.meta[m]=t.value;queueSave()}
  else if(s){
    S.settings[s]=t.type==='checkbox'?t.checked:(t.type==='range'||t.type==='number')?parseFloat(t.value):t.value;
    if(s==='rate')$('#rateVal').textContent=S.settings.rate;
    applyMeta();queueSave();
  }
});
edBody.addEventListener('change',async e=>{
  const t=e.target;
  if(t.dataset.videoField==='position'){
    const index=Number(t.dataset.videoIndex),video=(S.videos||[])[index];
    if(!video)return;
    const taken=(S.videos||[]).some((other,otherIndex)=>otherIndex!==index&&other.position===t.value);
    if(t.value&&(!VIDEO_POSITIONS.some(position=>position.id===t.value)||taken)){
      t.value=video.position||'';toast('Vị trí TV này đã được dùng hoặc không hợp lệ.');return;
    }
    video.position=t.value;save();renderEd();return;
  }
  if(t.dataset.k==='type'||t.dataset.k==='gallerySlot'||t.dataset.k==='hotspots'||t.dataset.k==='phases'||t.dataset.k==='text'){renderEd()}
  if(t.id==='imgPath'){
    const it=S.items.find(i=>i.id===ed.id);if(!it)return;
    try{it.img=projectAssetPath(t.value,'images');save();renderEd();toast('Đã cập nhật đường dẫn ảnh.')}
    catch(error){toast(`Đường dẫn ảnh không hợp lệ: ${error.message}`)}
    return;
  }
  if(t.id==='importJson'&&t.files[0]){
    try{
      const d=validMuseumData(JSON.parse(await t.files[0].text()));
      if(!confirm('Nhập file này sẽ thay thế toàn bộ nội dung hiện tại. Tiếp tục?'))return;
      S=d;save();ed.id=S.items[0]?S.items[0].id:null;applyMeta();renderEd();toast('Đã nhập dữ liệu JSON.');
    }catch(error){console.error('Không thể nhập file JSON.',error);toast(`File JSON không hợp lệ: ${error.message}`)}
    finally{t.value=''}
  }
});
edBody.addEventListener('click',e=>{
  const t=e.target;
  if(t.closest('#openDataFile')){openDataFile();return}
  if(t.closest('#addResourcePath')){
    const input=$('#resourcePath'),value=input&&input.value;
    try{
      const path=projectAssetPath(value,'resources');
      if(!path)throw new Error('Nhập đường dẫn tệp trong thư mục resources.');
      S.resources=S.resources||[];
      if(S.resources.some(file=>file.path===path))throw new Error('Đường dẫn này đã được thêm.');
      const name=path.split('/').pop();
      S.resources.push({id:uid(),name,path,type:'application/octet-stream'});
      save();renderEd();toast('Đã thêm đường dẫn tài liệu.');return;
    }catch(error){toast(error.message);return}
  }
  if(t.closest('#addVideoPath')){
    const input=$('#videoPath'),campaign=$('#museumVideoCampaign')?.value||'xiem';
    try{
      const path=projectAssetPath(input&&input.value,'videos');
      if(!path)throw new Error('Nhập đường dẫn video trong thư mục videos.');
      if(!/\.(mp4|webm|ogv|ogg)$/i.test(path))throw new Error('Video cần có đuôi .mp4, .webm, .ogv hoặc .ogg.');
      S.videos=S.videos||[];
      if(S.videos.some(video=>video.path===path&&video.campaign===campaign))throw new Error('Video này đã có trong chiến dịch.');
      const name=path.split('/').pop();
      const occupied=new Set((S.videos||[]).map(video=>video.position).filter(Boolean));
      const position=VIDEO_POSITIONS.find(slot=>!occupied.has(slot.id));
      S.videos.push({id:uid(),name,path,campaign,title:name.replace(/\.[^.]+$/,''),date:'',detail:'',script:'',question:'',position:position?.id||''});
      save();renderEd();toast('Đã thêm đường dẫn video.');return;
    }catch(error){toast(error.message);return}
  }
  const adminDownload=t.closest('[data-resource-admin-download]');
  if(adminDownload){downloadSavedResource((S.resources||[])[Number(adminDownload.dataset.resourceAdminDownload)]);return;}
  const adminDelete=t.closest('[data-resource-admin-delete]');
  if(adminDelete){const i=Number(adminDelete.dataset.resourceAdminDelete);if(confirm(`Xoá tài liệu “${(S.resources||[])[i]?.name||''}” khỏi kho tải xuống?`)){S.resources.splice(i,1);save();renderEd();toast('Đã xoá tài liệu.');}return;}
  const videoDelete=t.closest('[data-video-delete]');
  if(videoDelete){const i=Number(videoDelete.dataset.videoDelete);if(confirm(`Xoá video “${(S.videos||[])[i]?.name||''}”?`)){S.videos.splice(i,1);save();renderEd();toast('Đã xoá video.');}return;}
  if(t.closest('#addItem')){
    const canAddGallery=S.items.filter(isGalleryImage).length<MAX_GALLERY_IMAGES;
    const canAddDocImage=S.items.filter(isDocumentImage).length<MAX_DOCUMENT_IMAGES;
    const canAddDocText=S.items.filter(x=>x.type==='tailieu').length<MAX_DOCUMENT_SETS;
    const type=canAddGallery?'tranh':canAddDocText?'tailieu':canAddDocImage?'tulieuanh':'daocu';
    const slot=canAddGallery?firstAvailableGallerySlot(S.items):null;
    const it={id:uid(),type,title:'Hiện vật mới',date:'',origin:'',detail:'',script:'',question:'',img:'',art:'',text:'',phases:'',hotspots:'',inTour:true,gallerySlot:slot?.id||''};
    S.items.push(it);ed.id=it.id;save();renderEd();
    if(!canAddGallery)toast(`Đã đủ ${MAX_GALLERY_IMAGES} ảnh treo; hiện vật mới được tạo dạng ${TYPES[type].label.toLowerCase()}.`);
    return;
  }
  const act=t.closest('[data-act]');
  if(act){
    e.stopPropagation();
    const id=act.closest('li').dataset.id,i=S.items.findIndex(x=>x.id===id),a=act.dataset.act;
    if(a==='up'&&i>0)[S.items[i-1],S.items[i]]=[S.items[i],S.items[i-1]];
    if(a==='down'&&i<S.items.length-1)[S.items[i+1],S.items[i]]=[S.items[i],S.items[i+1]];
    if(a==='del'&&confirm(`Xoá hiện vật "${S.items[i].title}"?`)){S.items.splice(i,1);if(ed.id===id)ed.id=S.items[0]?S.items[0].id:null}
    save();renderEd();return;
  }
  const li=t.closest('.ed-list li[data-id]');
  if(li){ed.id=li.dataset.id;renderEd();return}
  if(t.closest('#imgDel')){const it=S.items.find(i=>i.id===ed.id);if(it){it.img='';save();renderEd()}return}
  const hp=t.closest('#hotpick');
  if(hp){
    const it=S.items.find(i=>i.id===ed.id);if(!it)return;
    const r=hp.getBoundingClientRect(),x=Math.round((e.clientX-r.left)/r.width*100),y=Math.round((e.clientY-r.top)/r.height*100);
    it.hotspots=(it.hotspots?it.hotspots.replace(/\s+$/,'')+'\n':'')+`${x} | ${y} | 0 | Tên điểm mới | Mô tả điểm này`;
    save();renderEd();return;
  }
  const thb=t.closest('[data-theme]');
  if(thb){
    const th=THEMES.find(x=>x.id===thb.dataset.theme);
    if(th&&confirm(`Nạp chủ đề "${th.name}"? Nội dung hiện tại sẽ bị thay thế.`)){
      const c=clone(th.data);S.meta=Object.assign({},S.meta,c.meta);S.items=norm({items:c.items}).items;
      save();ed.id=S.items[0]?S.items[0].id:null;applyMeta();renderEd();toast('Đã nạp chủ đề mẫu.');
    }
    return;
  }
  if(t.closest('#voiceTest')){
    try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance('Chào các em, đây là giọng đọc thuyết minh của bảo tàng ảo.');u.lang='vi-VN';u.rate=+S.settings.rate||1;const v=pickVoice();if(v){u.voice=v;u.lang=v.lang}else u.pitch=1.1;speechSynthesis.speak(u)}catch(err){toast('Trình duyệt này không hỗ trợ đọc giọng nói.')}
    return;
  }
  if(t.closest('#exportJson'))download(slug(S.meta.war)+'-sao-luu.json',JSON.stringify(S,null,2),'application/json');
  if(t.closest('#exportHtml')){
    const json=JSON.stringify(S).replace(/</g,'\\u003c');
    const re=/(<script id="seed" type="application\/json">)[\s\S]*?(<\/script>)/;
    download(slug(S.meta.war)+'.html',SRC.replace(re,(m,a,b)=>a+json+b),'text/html');
    document.querySelectorAll('link[href$="museum-fixed.css"]').forEach(asset=>downloadAsset(asset.href));
    ['museum-fixed.js','museum-data.js','museum-artwork.js','museum-walk.js','museum-walk-world.js'].forEach(name=>downloadAsset(new URL(name,location.href).href));
    ['videos/RGXM.mp4','videos/NH-DD.mp4','videos/ngoquyen938.mp4','images/phong-hien-vat-tay-son.webp','models/phao.glb','models/coc.glb','models/thuyenchienxiem.glb','models/tuong3d.glb','models/tuong3d3.glb','models/tuong3d4.glb','models/tuong3d5.glb','models/tuong3d6.glb','models/tuong-minh-mang.glb','models/tuong-le-thanh-tong.glb','models/tuong-ho-quy-ly.glb','models/bia-tien-si.glb','models/luat-hong-duc.glb','models/sung-than-co.glb','models/tien-giay-nha-ho.glb'].forEach(name=>downloadAsset(new URL(name,location.href).href));
    toast('Đã xuất mã và media. Đặt các file tải xuống vào đúng thư mục images, models, videos và resources của dự án.');
  }
  if(t.closest('#resetSample')&&confirm('Khôi phục nội dung mẫu sẽ xoá toàn bộ nội dung hiện tại. Tiếp tục?')){S=norm(clone(DEFAULT));save();ed.id=S.items[0].id;applyMeta();renderEd();toast('Đã khôi phục nội dung mẫu.')}
  if(t.closest('#clearAll')&&confirm('Xoá toàn bộ hiện vật? Hãy chắc chắn bạn đã sao lưu.')){S.items=[];ed.id=null;save();renderEd();toast('Bảo tàng đã trống. Bấm "Thêm hiện vật" để bắt đầu.')}
});

/* ====================== KHỞI ĐỘNG ====================== */
try{if('speechSynthesis' in window){speechSynthesis.getVoices();speechSynthesis.addEventListener('voiceschanged',()=>{if(!$('#editor').hidden&&ed.tab==='museum')renderEd()})}}catch(e){}
applyMeta();setTourUI();
if(DATA_LOAD_ERROR)toast(`Không tải được museum-data.json: ${DATA_LOAD_ERROR.message}. Hãy nhập JSON trong Quản lý → Lưu và chia sẻ.`);
else if(location.protocol==='file:'&&!STATIC_DATA)toast('Đang dùng nội dung mẫu. Mở Quản lý → Lưu và chia sẻ → Mở museum-data.json để nạp dữ liệu dự án.');
/* ====================== THAM QUAN 3D ĐI BỘ ====================== */

installWalk({S,T,TYPES,MODEL_DISPLAY_CONFIG,$,$$,esc,assetHref,thumb,toast,pickVoice,downloadSavedResource,endTour,stopNarration,ART,FILM_N,filmFrame,isGalleryImage,isDocumentImage,GALLERY_SLOTS,VIDEO_POSITIONS,MAX_GALLERY_IMAGES,MAX_DOCUMENT_IMAGES,MAX_DOCUMENT_SETS,getCurrentView:()=>cur.view});

})();
