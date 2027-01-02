import { createWalkWorld } from './museum-walk-world.js';

export function installWalk(context) {
  const {S, T, TYPES, MODEL_DISPLAY_CONFIG, $, $$, esc, assetHref, thumb, toast, pickVoice, downloadSavedResource, endTour, stopNarration, ART, FILM_N, filmFrame, isGalleryImage, isDocumentImage, GALLERY_SLOTS, VIDEO_POSITIONS, MAX_GALLERY_IMAGES, MAX_DOCUMENT_IMAGES, MAX_DOCUMENT_SETS, getCurrentView} = context;
  const THREE = window.THREE;
const WALK_TYPES={
  gallery:{label:'Phòng tư liệu hình ảnh',icon:'🖼',center:[-14,0],color:0x4a1718},
  artifacts:{label:'Phòng tư liệu hiện vật',icon:'🏺',center:[19.5,0],color:0x252a30},
  battle:{label:'Phòng chiếu phim',icon:'🎬',center:[0,-14],color:0x17332e},
  documents:{label:'Phòng tư liệu',icon:'📜',center:[0,14],color:0x39271a}
};
const W={active:false,ready:false,loopRunning:false,renderer:null,scene:null,camera:null,root:null,targets:[],solids:[],rooms:[],keys:{},stick:{x:0,y:0},velocity:{x:0,z:0},yaw:0,pitch:0,last:0,ray:null,centerRay:null,current:null,activeCampaign:'xiem',promptAt:0,promptText:'',statusText:'',screenCanvas:null,screenTexture:null,screenLast:0,tvScreens:[],tvVideoElements:{},tvVideoTextures:{},tvPreviewsLoaded:false,ships:[],battleFleet:[],battleArmy:[],battleShots:[],battleEffects:[],battleMuzzles:[],battleGroup:null,battleCampaignGroups:{},battleOriginalFov:null,battleElapsed:0,battlePaused:false,battleRunning:false,battleSiegeTriggered:false,battleStart:0,battlePhase:-1,wasLocked:false};
const WALK_BATTLE_SCENES=[
  {title:'Chọn khúc sông làm trận địa',caption:'Quân Xiêm có khoảng 5 vạn người và 300 thuyền; Tây Sơn khoảng 2 vạn. Nguyễn Huệ chọn đoạn sông Tiền từ Rạch Gầm đến Xoài Mút, nơi cù lao và hai bờ giúp che giấu quân mai phục.'},
  {title:'Nhử quân Xiêm tiến sâu',caption:'Một thuyền Tây Sơn ra khiêu chiến rồi giả thua rút lui. Đội thuyền Xiêm đuổi theo, tiến vào khúc sông đã được chuẩn bị.'},
  {title:'Khóa hai đầu, khép thế trận',caption:'Khi quân Xiêm lọt vào trận địa, thủy binh Tây Sơn từ Rạch Gầm và Xoài Mút đồng loạt xuất kích, chặn đường tiến và đường rút.'},
  {title:'Pháo lệnh và hỏa công',caption:'Pháo binh từ bờ phối hợp với thủy binh. Đạn pháo và hỏa công đánh vào đội thuyền đang đi sát nhau trên sông.'},
  {title:'Đội hình Xiêm rối loạn',caption:'Thuyền trúng đạn bốc cháy, một số bị đánh chìm; đội hình bị chia cắt và không thể hỗ trợ lẫn nhau.'},
  {title:'Chiến thắng Rạch Gầm – Xoài Mút',caption:'Trận đánh đầu năm 1785 kết thúc trong chưa đầy một ngày. Phần lớn quân Xiêm bị đánh tan, số còn lại tháo chạy.'}
];
const WALK_THANH_SCENES=[
  {title:'Tập kết và xuất quân từ Tam Điệp',caption:'Ngày 30 tháng Chạp năm Mậu Thân, đại quân Tây Sơn chia thành nhiều đạo, tiến công trên các hướng phối hợp.'},
  {title:'Tiến công đồn Ngọc Hồi',caption:'Đạo quân do Quang Trung trực tiếp chỉ huy áp sát đồn Ngọc Hồi, cửa ngõ phía nam Thăng Long.'},
  {title:'Khiên rơm mở đường xung phong',caption:'Quân Tây Sơn dùng khiên ghép bằng ván, phủ rơm thấm nước để chống hỏa lực rồi tiến sát lũy.'},
  {title:'Đô đốc Long tập kích Đống Đa',caption:'Cùng lúc, đạo quân của Đô đốc Long bất ngờ đánh đồn Đống Đa, phá vỡ tuyến phòng thủ phía tây nam.'},
  {title:'Quân Thanh tan rã, Tôn Sĩ Nghị bỏ chạy',caption:'Hai hướng tiến công phối hợp khiến hệ thống phòng thủ sụp đổ; quân Thanh rút chạy khỏi Thăng Long.'},
  {title:'Quang Trung tiến vào Thăng Long',caption:'Trưa mùng 5 Tết Kỷ Dậu, quân Tây Sơn giải phóng Thăng Long và giành thắng lợi quyết định.'}
];
const WALK_TOUCH=matchMedia('(hover:none) and (pointer:coarse)').matches;
function walkStickReset(){
  W.stick.x=0;W.stick.y=0;
  const knob=$('#walkJoystickKnob');if(knob)knob.style.transform='';
}
function walkMakeUI(){
  const old=$('#walk3d');if(old)return;
  const root=document.createElement('div');root.id='walk3d';root.hidden=true;
  root.innerHTML=`
    <canvas id="walkCanvas" aria-label="Không gian bảo tàng ba chiều"></canvas>
    <div class="walk-top"><div class="walk-brand">🏛 ${esc(S.meta.war)}</div>
      <div class="walk-rooms"><button data-wroom="gallery">🖼 Phòng tranh</button><button data-wroom="artifacts">🏺 Hiện vật</button><button data-wroom="battle">🎬 Phòng chiếu phim</button><button data-wroom="documents">📜 Tư liệu</button></div>
      <div class="walk-tools"><button id="walkHome">← Sảnh chính</button><button id="walkIntroBtn">Hướng dẫn</button></div>
    </div>
    <div class="walk-cross" aria-hidden="true">+</div>
    <div id="walkPrompt" class="walk-prompt">Nhấn “Bắt đầu tham quan”, sau đó dùng WASD hoặc joystick để đi và kéo chuột/vuốt màn hình để nhìn quanh.</div>
    <aside id="walkBattlePanel" class="walk-battle-panel" hidden aria-live="polite">
      <div class="walk-battle-heading"><span id="walkBattleCount">TRẬN RẠCH GẦM – XOÀI MÚT</span><button type="button" data-battle-control="close" aria-label="Đóng phần tái hiện">Đóng</button></div>
      <div class="walk-battle-track" id="walkBattleTrack"></div>
      <h2 id="walkBattleTitle"></h2><p id="walkBattleCaption"></p>
      <div class="walk-battle-actions"><button type="button" data-battle-control="previous">Cảnh trước</button><button type="button" data-battle-control="pause">Tạm dừng</button><button type="button" data-battle-control="next">Cảnh sau</button><button type="button" data-battle-control="replay">Xem lại</button></div>
    </aside>
    <div class="walk-help">Di chuyển: <b>W A S D</b> hoặc phím mũi tên · Nhìn quanh: <b>di chuyển chuột</b> · Tương tác: <b>E</b> hoặc nhấp chuột khi ngắm hiện vật · <b>Esc</b>: nhả chuột</div>
    <div class="walk-status" id="walkStatus">Đang ở sảnh trung tâm</div>
    <div class="walk-mobile"><div class="walk-joystick" id="walkJoystick" role="application" aria-label="Joystick di chuyển: kéo để đi theo hướng đã chọn"><div class="walk-joystick-base" id="walkJoystickBase"><div class="walk-joystick-knob" id="walkJoystickKnob"></div></div><span class="walk-joystick-label">Di chuyển</span></div></div>
    <button class="walk-interact" id="walkInteract">✦ Tương tác</button>
    <div class="walk-overlay" id="walkIntro"><div class="walk-card"><p class="eyebrow">Không gian trưng bày tương tác</p><h2>Khám phá bảo tàng bằng góc nhìn người tham quan</h2><p>Bước qua sảnh trung tâm để tự do đi vào bốn phòng. Tranh được treo trên tường; hiện vật đặt trên bệ trưng bày; sa hình có thể tái hiện diễn biến trận đánh; phòng tư liệu có các văn bản để đọc.</p><div><span class="walk-pill">WASD / phím mũi tên</span><span class="walk-pill">Chuột để nhìn quanh</span><span class="walk-pill">E để tương tác</span><span class="walk-pill">Điện thoại: joystick để đi, vuốt để nhìn quanh</span></div><p class="small">Một số hiện vật 3D là mô hình minh họa; các tượng tiêu biểu được dựng từ mô hình 3D riêng. Giáo viên có thể cập nhật hiện vật, mô tả và thuyết minh qua mục “Quản lý”.</p><div class="walk-buttons"><button class="primary" id="walkBegin">Bắt đầu tham quan 3D</button><button id="walkBack">Quay lại giao diện danh mục</button></div></div></div>
    <aside class="walk-detail" id="walkDetail" hidden><button class="close" id="walkDetailClose" aria-label="Đóng">×</button><div id="walkDetailContent"></div></aside>
    <div class="walk-image-zoom" id="walkImageZoom" hidden role="dialog" aria-modal="true" aria-label="Ảnh phóng to"><button class="walk-image-close" id="walkImageClose" aria-label="Đóng ảnh">×</button><div class="walk-image-content" id="walkImageContent"></div></div>
  `;
  document.body.appendChild(root);
  $('#walkBattleTrack').innerHTML=WALK_BATTLE_SCENES.map((scene,index)=>`<button type="button" data-battle-scene="${index}" aria-label="Cảnh ${index+1}: ${esc(scene.title)}" title="${esc(scene.title)}">${index+1}</button>`).join('');
  const btn=document.createElement('button');btn.id='enter3D';btn.className='btn primary';btn.textContent='🚶 Khám phá không gian 3D';
  const entryBtns=$('.entry-btns');if(entryBtns)entryBtns.insertBefore(btn,entryBtns.firstChild);
  if($('#enterBtn')){ $('#enterBtn').textContent='Xem theo danh mục';$('#enterBtn').classList.remove('primary'); }
  const topbtn=document.createElement('button');topbtn.id='top3D';topbtn.className='btn';topbtn.textContent='🚶 Không gian 3D';
  const topTour=$('#tourIdle');if(topTour)topTour.appendChild(topbtn);
  btn.onclick=walkOpen;topbtn.onclick=walkOpen;
  $('#walkHome').onclick=walkLeave;$('#walkBack').onclick=walkLeave;
  $('#walkIntroBtn').onclick=()=>{$('#walkIntro').hidden=false;if(document.pointerLockElement=== $('#walkCanvas'))document.exitPointerLock?.()};
  $('#walkBegin').onclick=()=>{if(!W.ready){walkInit();}if(W.ready){$('#walkIntro').hidden=true;$('#walkDetail').hidden=true;walkRequestLock();}};
  $('#walkDetailClose').onclick=walkCloseDetail;
  $('#walkBattlePanel').addEventListener('click',e=>{
    const scene=e.target.closest('[data-battle-scene]');
    if(scene){walkSeekBattle(+scene.dataset.battleScene);return}
    const control=e.target.closest('[data-battle-control]')?.dataset.battleControl;
    if(control==='pause')walkToggleBattlePause();
    else if(control==='previous')walkSeekBattle(Math.max(0,W.battlePhase-1));
    else if(control==='next')walkSeekBattle(Math.min(5,W.battlePhase+1));
    else if(control==='replay')walkPlayBattle();
    else if(control==='close')walkStopBattle();
  });
  $('#walkInteract').onclick=walkInteract;
  $('#walkImageClose').onclick=walkCloseGalleryImage;
  $('#walkImageZoom').addEventListener('click',e=>{if(e.target.id==='walkImageZoom')walkCloseGalleryImage()});
  root.querySelectorAll('[data-wroom]').forEach(b=>b.addEventListener('click',()=>walkTeleport(b.dataset.wroom)));
  // Joystick cảm ứng: kéo núm theo hướng muốn đi, thả tay để dừng.
  // Dùng cả Pointer Events và Touch Events để chạy được trên mọi trình duyệt điện thoại.
  const stickHost=$('#walkJoystick'),stickBase=$('#walkJoystickBase'),stickKnob=$('#walkJoystickKnob');
  const touchById=(list,id)=>{for(const t of list)if(t.identifier===id)return t;return null};
  let stickPointer=null,stickTouch=null;
  const stickApply=(clientX,clientY)=>{
    if(!stickBase)return;
    const rect=stickBase.getBoundingClientRect();
    if(!rect.width)return;
    const radius=rect.width*.5,max=radius*.62;
    let dx=clientX-(rect.left+radius),dy=clientY-(rect.top+radius);
    const dist=Math.hypot(dx,dy);
    if(dist>max){dx=dx/dist*max;dy=dy/dist*max}
    W.stick.x=dx/max;W.stick.y=-dy/max;
    if(stickKnob)stickKnob.style.transform=`translate(${dx.toFixed(1)}px,${dy.toFixed(1)}px)`;
  };
  if(stickHost){
    stickHost.addEventListener('contextmenu',e=>e.preventDefault());
    stickHost.addEventListener('pointerdown',e=>{
      if(stickTouch!==null)return;
      if(e.pointerType==='mouse'&&e.button!==0)return;
      e.preventDefault();stickPointer=e.pointerId;
      try{stickHost.setPointerCapture(e.pointerId)}catch(_){}
      stickApply(e.clientX,e.clientY);
    });
    window.addEventListener('pointermove',e=>{
      if(e.pointerId!==stickPointer||stickTouch!==null)return;
      e.preventDefault();stickApply(e.clientX,e.clientY);
    },{passive:false});
    ['pointerup','pointercancel'].forEach(type=>window.addEventListener(type,e=>{
      if(e.pointerId!==stickPointer)return;
      stickPointer=null;walkStickReset();
    }));
    // Touch Events: trình duyệt điện thoại luôn gửi sự kiện này kể cả khi ngón tay ra ngoài vòng tròn.
    stickHost.addEventListener('touchstart',e=>{
      if(stickTouch!==null)return;
      const t=e.changedTouches[0];if(!t)return;
      e.preventDefault();
      stickTouch=t.identifier;stickApply(t.clientX,t.clientY);
    },{passive:false});
    stickHost.addEventListener('touchmove',e=>{
      if(stickTouch===null)return;
      const t=touchById(e.touches,stickTouch);if(!t)return;
      e.preventDefault();stickApply(t.clientX,t.clientY);
    },{passive:false});
    ['touchend','touchcancel'].forEach(type=>stickHost.addEventListener(type,e=>{
      for(const t of e.changedTouches)if(t.identifier===stickTouch){stickTouch=null;walkStickReset();return}
    },{passive:true}));
  }
  $('#walkCanvas').addEventListener('click',()=>{
    if(WALK_TOUCH)return;
    if(!W.active||!$('#walkIntro').hidden||!$('#walkDetail').hidden)return;
    if(document.pointerLockElement!==$('#walkCanvas'))walkRequestLock();else walkInteract();
  });
  // Vuốt để nhìn quanh: nhận cả pointer events và touch events, giữ nguyên khi ngón tay ra ngoài canvas.
  const lookSurface=$('#walk3d');
  const lookBlocked=()=>!W.active||!$('#walkIntro').hidden||!$('#walkDetail').hidden||!$('#walkImageZoom').hidden||W.battleRunning;
  const lookTargetBlocked=target=>!!target.closest('.walk-mobile,.walk-top,.walk-battle-panel,.walk-detail,.walk-overlay,.walk-image-zoom');
  const lookAt=(x,y)=>{
    if(W.touchX!=null){W.yaw-=(x-W.touchX)*.006;W.pitch=Math.max(-1.1,Math.min(1.1,W.pitch-(y-W.touchY)*.004));walkApplyLook();}
    W.touchX=x;W.touchY=y;
  };
  const lookEnd=()=>{W.touchX=null;W.touchY=null;lookPointer=null;lookTouchId=null};
  let lookPointer=null,lookTouchId=null,lookTouchSeen=false;
  lookSurface.addEventListener('pointerdown',e=>{
    if(e.pointerType!=='touch'||lookTouchSeen||lookBlocked())return;
    if(lookTargetBlocked(e.target))return;
    lookPointer=e.pointerId;W.touchX=e.clientX;W.touchY=e.clientY;
  });
  lookSurface.addEventListener('pointermove',e=>{
    if(e.pointerId!==lookPointer||lookTouchSeen)return;
    if(lookBlocked()){lookEnd();return}
    lookAt(e.clientX,e.clientY);
  });
  ['pointerup','pointercancel'].forEach(type=>lookSurface.addEventListener(type,e=>{if(e.pointerId===lookPointer)lookEnd()}));
  lookSurface.addEventListener('touchstart',e=>{
    lookTouchSeen=true;
    if(lookBlocked()||lookTouchId!==null)return;
    const t=e.changedTouches[0];if(!t||lookTargetBlocked(e.target))return;
    lookTouchId=t.identifier;W.touchX=t.clientX;W.touchY=t.clientY;
  },{passive:true});
  lookSurface.addEventListener('touchmove',e=>{
    if(lookTouchId===null||lookBlocked())return;
    const t=touchById(e.touches,lookTouchId);if(!t)return;
    if(e.cancelable)e.preventDefault();
    lookAt(t.clientX,t.clientY);
  },{passive:false});
  ['touchend','touchcancel'].forEach(type=>lookSurface.addEventListener(type,e=>{
    for(const t of e.changedTouches)if(t.identifier===lookTouchId){lookEnd();return}
  },{passive:true}));
  $('#walkDetailContent').addEventListener('click',e=>{
    if(e.target.closest('#walkSpeak'))walkSpeak(W.current);
    if(e.target.closest('#walkReplay'))walkPlayBattle();
  });
  document.addEventListener('pointerlockchange',()=>{
    W.wasLocked=document.pointerLockElement===$('#walkCanvas');
    const s=$('#walkStatus');if(s&&W.active)s.textContent=(W.wasLocked?'Điều khiển chuột đang bật · ':'')+walkLocationLabel();
  });
  document.addEventListener('mousemove',e=>{
    if(!W.active||document.pointerLockElement!==$('#walkCanvas')||!$('#walkIntro').hidden||!$('#walkDetail').hidden)return;
    W.yaw-=e.movementX*.0022;W.pitch=Math.max(-1.12,Math.min(1.12,W.pitch-e.movementY*.002));walkApplyLook();
  });
  document.addEventListener('keydown',e=>{
    if(!W.active)return;
    if(['w','a','s','d','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Shift'].includes(e.key)){
      W.keys[e.key.toLowerCase()]=true;
      if(e.key.startsWith('Arrow'))W.keys[({ArrowUp:'w',ArrowDown:'s',ArrowLeft:'a',ArrowRight:'d'})[e.key]]=true;
      if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' '].includes(e.key))e.preventDefault();
    }
    if(e.key.toLowerCase()==='e'&&$('#walkIntro').hidden&&$('#walkDetail').hidden)walkInteract();
    if(e.key==='Escape'){
      if(!$('#walkImageZoom').hidden)walkCloseGalleryImage();
      else if(!$('#walkDetail').hidden)walkCloseDetail();
      else if(!$('#walkIntro').hidden)walkLeave();
    }
    if(e.key==='Tab'&&$('#walkIntro').hidden){e.preventDefault();$('#walkIntro').hidden=false;if(document.pointerLockElement===$('#walkCanvas'))document.exitPointerLock?.()}
  });
  document.addEventListener('keyup',e=>{
    W.keys[e.key.toLowerCase()]=false;
    if(e.key.startsWith('Arrow'))W.keys[({ArrowUp:'w',ArrowDown:'s',ArrowLeft:'a',ArrowRight:'d'})[e.key]]=false;
  });
  window.addEventListener('blur',()=>{W.keys={};walkStickReset();W.velocity.x=0;W.velocity.z=0;});
}
function walkOpen(){
  if(T.on)endTour();stopNarration();
  if(!window.THREE){toast('Không tải được thư viện 3D. Hãy kiểm tra kết nối Internet rồi tải lại file HTML.');return}
  if(!W.ready)walkInit();
  if(!W.ready)return;
  W.active=true;$('#walk3d').hidden=false;$('#walkIntro').hidden=false;$('#walkDetail').hidden=true;
  document.body.dataset.view='walk3d';$('#caption').classList.remove('show');document.body.classList.remove('cap-on');
  walkResize();walkStartLoop();
}
function walkLeave(){
  if(!$('#walkBattlePanel').hidden)walkStopBattle();
  if(!$('#walkDetail').hidden)walkCloseDetail();
  if(!$('#walkImageZoom').hidden)walkCloseGalleryImage();
  if(document.pointerLockElement===$('#walkCanvas'))document.exitPointerLock?.();
  W.active=false;W.battleRunning=false;W.keys={};walkStickReset();$('#walk3d').hidden=true;$('#walkIntro').hidden=true;$('#walkDetail').hidden=true;
  document.body.dataset.view=getCurrentView()||'entry';
}
function walkRequestLock(){
  const c=$('#walkCanvas');if(c&&c.requestPointerLock){try{const p=c.requestPointerLock();if(p&&p.catch)p.catch(()=>{})}catch(e){}}
}
function walkInit(){
  if(W.ready)return;
  if(!window.THREE){walkTextToast('Thư viện 3D chưa tải được. Cần có kết nối Internet để tải Three.js.');return}
  try{
    const T3=window.THREE,canvas=$('#walkCanvas');
    W.renderer=new T3.WebGLRenderer({canvas,antialias:false,alpha:false,powerPreference:'high-performance'});
    W.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1));W.renderer.setSize(window.innerWidth,window.innerHeight,false);
    W.renderer.outputColorSpace=T3.SRGBColorSpace;W.renderer.toneMapping=T3.ACESFilmicToneMapping;W.renderer.toneMappingExposure=1.22;
    // Tắt đổ bóng để mọi bề mặt, nhất là các bức tường, sáng và rõ ràng hơn.
    W.renderer.shadowMap.enabled=false;
    W.scene=new T3.Scene();W.scene.background=new T3.Color(0x100b0a);W.scene.fog=new T3.FogExp2(0x100b0a,.0082);
    W.camera=new T3.PerspectiveCamera(72,window.innerWidth/window.innerHeight,.1,100);W.camera.position.set(0,1.8,2.5);W.yaw=0;W.pitch=0;W.camera.rotation.order='YXZ';
    W.scene.add(new T3.HemisphereLight(0xf9e8cf,0x241711,1.55));W.scene.add(new T3.AmbientLight(0xffe9c9,.36));
    const key=new T3.DirectionalLight(0xffd7a0,2.1);key.position.set(-5,12,7);key.castShadow=false;W.scene.add(key);
    const fill=new T3.DirectionalLight(0xd8e6ff,.55);fill.position.set(6,8,-6);fill.castShadow=false;W.scene.add(fill);
    W.targets=[];W.solids=[];W.ships=[];W.rooms=[];
    world.buildArchitecture();world.buildGallery();world.buildArtifacts();world.buildStatueDisplays();world.buildBattle();world.buildDocuments();world.buildAtmosphere();
    W.ray=new T3.Raycaster();W.centerRay=new T3.Vector2(0,0);W.ready=true;W.last=performance.now();
    window.addEventListener('resize',walkResize);
  }catch(err){console.error(err);walkTextToast('Không khởi tạo được không gian 3D trên trình duyệt này. Hãy thử Chrome hoặc Edge mới nhất.');}
}
function walkTextToast(msg){const p=$('#walkPrompt');if(p)p.textContent=msg;}
function walkResize(){if(!W.renderer||!W.camera)return;const w=window.innerWidth,h=window.innerHeight;W.camera.aspect=w/h;W.camera.updateProjectionMatrix();W.renderer.setSize(w,h,false);W.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1));}
function walkApplyLook(){if(!W.camera)return;W.camera.rotation.order='YXZ';W.camera.rotation.set(W.pitch,W.yaw,0,'YXZ');}

  const world = createWalkWorld({W, THREE, WALK_TYPES, S, MODEL_DISPLAY_CONFIG, $, $$, assetHref, ART, FILM_N, filmFrame, isGalleryImage, isDocumentImage, GALLERY_SLOTS, VIDEO_POSITIONS, MAX_GALLERY_IMAGES, MAX_DOCUMENT_IMAGES, MAX_DOCUMENT_SETS, toast});
function walkLocationLabel(){
  if(!W.camera)return 'Sảnh trung tâm';const x=W.camera.position.x,z=W.camera.position.z;const r=W.rooms.find(a=>x>=a.minX&&x<=a.maxX&&z>=a.minZ&&z<=a.maxZ);return r?r.label:'Sảnh trung tâm';
}
function walkTeleport(id){
  if(!W.camera)return;const p={gallery:{x:-10.3,z:0,yaw:Math.PI/2},artifacts:{x:10.3,z:0,yaw:-Math.PI/2},battle:{x:0,z:-9.4,yaw:0,pitch:-.36},documents:{x:0,z:10.3,yaw:Math.PI},hall:{x:0,z:2.5,yaw:0}}[id]||{x:0,z:2.5,yaw:0};
  W.camera.position.set(p.x,1.8,p.z);W.velocity.x=0;W.velocity.z=0;W.yaw=p.yaw;W.pitch=p.pitch||0;walkApplyLook();W.current=null;$('#walkStatus').textContent=p.label||WALK_TYPES[id]?.label||'Sảnh trung tâm';$('#walkPrompt').textContent='Hãy quan sát xung quanh, hướng tâm ngắm vào một hiện vật rồi nhấn E.';
  if(id==='battle')world.primeVideoPreviews();
}
function walkInBounds(x,z){return W.rooms.some(r=>x>=r.minX&&x<=r.maxX&&z>=r.minZ&&z<=r.maxZ);}
function walkCollision(x,z){const r=.32;return W.solids.some(b=>x+r>b.minX&&x-r<b.maxX&&z+r>b.minZ&&z-r<b.maxZ);}
function walkMove(dt){
  if(!W.active||!W.camera||!$('#walkIntro').hidden||!$('#walkDetail').hidden||!$('#walkImageZoom').hidden){W.velocity.x=0;W.velocity.z=0;return;}
  const stick=W.stick||{x:0,y:0};
  let f=(W.keys.w||W.keys.arrowup?1:0)-(W.keys.s||W.keys.arrowdown?1:0)+stick.y,
      r=(W.keys.d||W.keys.arrowright?1:0)-(W.keys.a||W.keys.arrowleft?1:0)+stick.x;
  const len=Math.hypot(f,r);if(len>1){f/=len;r/=len}
  const speed=W.keys.shift?6:4.1;
  const targetX=len?(-Math.sin(W.yaw)*f+Math.cos(W.yaw)*r)*speed:0;
  const targetZ=len?(-Math.cos(W.yaw)*f-Math.sin(W.yaw)*r)*speed:0;
  const blend=1-Math.exp(-12*dt);
  W.velocity.x+=(targetX-W.velocity.x)*blend;W.velocity.z+=(targetZ-W.velocity.z)*blend;
  if(Math.abs(W.velocity.x)<.015)W.velocity.x=0;if(Math.abs(W.velocity.z)<.015)W.velocity.z=0;
  let nx=W.camera.position.x+W.velocity.x*dt,nz=W.camera.position.z;
  if(walkInBounds(nx,nz)&&!walkCollision(nx,nz))W.camera.position.x=nx;else W.velocity.x=0;
  nx=W.camera.position.x;nz=W.camera.position.z+W.velocity.z*dt;
  if(walkInBounds(nx,nz)&&!walkCollision(nx,nz))W.camera.position.z=nz;else W.velocity.z=0;
}
function walkFindHit(){
  if(!W.camera||!W.ray)return null;W.ray.setFromCamera(W.centerRay,W.camera);const hits=W.ray.intersectObjects(W.targets,true);
  for(const h of hits){if(h.distance>7.5)continue;let o=h.object;while(o){if(o.userData&&o.userData.item)return{o,item:o.userData.item,distance:h.distance};o=o.parent;}}
  return null;
}
function walkUpdatePrompt(now){
  if(!W.active||!$('#walkIntro').hidden||!$('#walkDetail').hidden)return;
  if(W.battleRunning){const status=walkLocationLabel()+' · Đang tái hiện trận đánh';if(status!==W.statusText){$('#walkStatus').textContent=status;W.statusText=status;}return;}
  if(walkLocationLabel()===WALK_TYPES.battle.label)world.primeVideoPreviews();
  if(now-W.promptAt<50)return;W.promptAt=now;
  const hit=walkFindHit();W.current=hit?hit.item:null;
  const prompt=hit?(WALK_TOUCH?'Chạm “Tương tác”':'E / nhấp chuột')+'  ·  '+hit.item.title+'  ·  '+(hit.item.isVideoScreen?'Phát video':'Mở thuyết minh'):WALK_TOUCH?'Kéo joystick để đi · Vuốt màn hình để nhìn quanh':document.pointerLockElement===$('#walkCanvas')?'Di chuyển bằng WASD · Ngắm vào vật thể để tương tác':'Nhấp vào cảnh 3D để bật điều khiển góc nhìn';
  if(prompt!==W.promptText){const p=$('#walkPrompt');p.textContent=prompt;p.style.borderColor=hit?'rgba(255,212,110,.9)':'rgba(230,196,122,.45)';W.promptText=prompt;}
  const status=walkLocationLabel()+(W.battleRunning?' · Đang tái hiện trận đánh':'');
  if(status!==W.statusText){$('#walkStatus').textContent=status;W.statusText=status;}
}
function walkInteract(){
  if(!W.active||!$('#walkIntro').hidden||!$('#walkDetail').hidden||!$('#walkImageZoom').hidden)return;
  const hit=walkFindHit();if(!hit){$('#walkPrompt').textContent='Hãy hướng tâm ngắm vào tranh, hiện vật, sa hình hoặc văn bản để mở nội dung.';return;}
  //if(['xiem-4','thanh-4'].includes(hit.item.gallerySlot)){walkShowGalleryImage(hit.item);return;}
  if(hit.item.isVideoScreen){walkPlayCampaignVideo(hit.item.videoId);return;}
  walkOpenItem(hit.item);
}
function walkShowGalleryImage(it){
  W.keys={};W.velocity.x=0;W.velocity.z=0;
  $('#walkImageContent').innerHTML=artHTML(it);
  const image=$('#walkImageContent img');if(image)image.alt=it.title||'Ảnh tư liệu';
  $('#walkImageZoom').hidden=false;
  if(document.pointerLockElement===$('#walkCanvas'))document.exitPointerLock?.();
}
function walkCloseGalleryImage(){
  $('#walkImageZoom').hidden=true;$('#walkImageContent').replaceChildren();
  W.velocity.x=0;W.velocity.z=0;
}
function walkPlayCampaignVideo(videoId){
  const metadata=(S.videos||[]).find(item=>item.id===videoId);
  const video=W.tvVideoElements[videoId];
  if(!video){toast('Không tìm thấy video cho màn chiếu này.');return;}
  Object.entries(W.tvVideoElements).forEach(([id,other])=>{if(id!==videoId){other.pause();other.muted=true;}});
  video.muted=false;video.volume=1;
  if(video.readyState>=1)video.currentTime=0;
  video.controls=true;
  video.style.position='relative';video.style.width='auto';video.style.height='auto';video.style.maxWidth='100%';video.style.maxHeight='42vh';
  video.style.opacity='1';video.style.pointerEvents='auto';video.style.left='auto';video.style.top='auto';video.style.background='#000';video.style.borderRadius='10px';
  const label=metadata?.title||metadata?.name||'Video phòng chiếu phim';
  const content=$('#walkDetailContent');
  content.innerHTML=`<span class="badge">📺 TV phòng chiếu phim</span><h2>${esc(label)}</h2><p class="meta">${esc([metadata?.date,metadata?.name].filter(Boolean).join(' · '))}</p>${metadata?.detail?`<div class="body"><p>${esc(metadata.detail)}</p></div>`:''}${metadata?.question?`<div class="question"><b>Câu hỏi suy ngẫm</b><p>${esc(metadata.question)}</p></div>`:''}<div id="walkActiveVideo" style="display:flex;justify-content:center"></div><div class="actions"><button id="walkDetailClose2">Đóng video</button></div>`;
  content.querySelector('#walkActiveVideo').append(video);
  $('#walkDetail').hidden=false;
  $('#walkDetailClose2').onclick=walkCloseDetail;
  $('#walkDetailClose').onclick=walkCloseDetail;
  if(document.pointerLockElement===$('#walkCanvas'))document.exitPointerLock?.();
  const playback=video.play();
  const showPlayback=()=>{
    $('#walkPrompt').textContent=`Đang phát video: ${label}.`;
    toast(`Đang phát video: ${label}.`);
  };
  if(playback&&playback.then)playback.then(showPlayback).catch(error=>{
    if(error.name==='AbortError'&&!video.paused&&video.currentTime>0){showPlayback();return;}
    console.error(`Không phát được video ${videoId}.`,error);
    toast(`Không phát được video: ${error.message}`);
  });
}
function walkCloseDetail(){
  const activeVideo=$('#walkActiveVideo video');
  if(activeVideo){
    activeVideo.pause();activeVideo.controls=false;activeVideo.muted=true;
    activeVideo.style.position='fixed';activeVideo.style.width='1px';activeVideo.style.height='1px';activeVideo.style.maxWidth='';activeVideo.style.maxHeight='';
    activeVideo.style.opacity='0';activeVideo.style.pointerEvents='none';activeVideo.style.left='-10px';activeVideo.style.top='-10px';activeVideo.style.background='';activeVideo.style.borderRadius='';
    document.body.append(activeVideo);
  }
  $('#walkDetailContent').querySelectorAll('video').forEach(video=>video.pause());
  $('#walkDetail').hidden=true;
}
function walkOpenItem(it){
  if(!it)return;W.current=it;
  const type=TYPES[it.type]||{icon:'🏛',label:'Hiện vật'};
  const intro=it.type==='tailieu'?(it.text||it.detail):(it.detail||it.text||'Chưa có nội dung thuyết minh.');
  const paragraphs=String(intro||'').split(/\n+/).map(s=>s.trim()).filter(Boolean).map(s=>`<p>${esc(s)}</p>`).join('');
  const image=(it.art||it.img)?`<div class="mini-art">${thumb(it)}</div>`:'';
  const resourcePanel=it.isResourceCabinet?`<section class="walk-resource-list"><p>Chọn tài liệu bên dưới để tải về thiết bị.</p>${(S.resources||[]).length?(S.resources||[]).map((f,i)=>`<div class="resource-file"><span class="resource-file-type">📄</span><span class="resource-file-name">${esc(f.name)}<small>${esc(f.path||f.name)}</small></span><button class="primary" type="button" data-walk-resource-download="${i}">⬇ Tải xuống</button></div>`).join(''):'<p class="resource-empty">Hiện chưa có tài liệu. Ban quản lý có thể thêm đường dẫn trong mục “Quản lý bảo tàng” → “Tải tài liệu”.</p>'}</section>`:'';
  const videos=it.isVideoScreen?(S.videos||[]).filter(v=>v.campaign===(it.campaign||'xiem')):[];
  const videoPanel=it.isVideoScreen?`<section class="walk-video-list"><p>Video cho chiến dịch này:</p>${videos.length?videos.map(v=>`<div class="resource-file"><span class="resource-file-type">🎬</span><span class="resource-file-name">${esc(v.name)}<small>${esc(v.path||v.name)}</small></span><button class="primary" type="button" data-play-video="${esc(v.id)}">▶ Phát video</button></div>`).join(''):'<p class="resource-empty">Chưa có video bổ sung. Có thể thêm đường dẫn tại Quản lý bảo tàng → Tải tài liệu.</p>'}<div id="walkVideoPlayer"></div></section>`:'';
  $('#walkDetailContent').innerHTML=`<span class="badge">${it.isVideoScreen?'📺':type.icon} ${esc(it.isVideoScreen?'TV phòng chiếu phim':type.label)}</span><h2>${esc(it.title)}</h2><p class="meta">${esc([it.date,it.origin].filter(Boolean).join(' · '))}</p>${image}<div class="body">${paragraphs|| (it.isResourceCabinet||it.isVideoScreen?'': '<p>Chưa có nội dung mô tả cho hiện vật này.</p>')}</div>${resourcePanel}${videoPanel}${it.question?`<div class="question"><b>Câu hỏi suy ngẫm</b><p>${esc(it.question)}</p></div>`:''}<div class="actions">${it.isResourceCabinet||it.isVideoScreen?'': '<button class="primary" id="walkSpeak">🔊 Nghe thuyết minh</button>'}${['sahinh','phim'].includes(it.type)?'<button class="primary" id="walkReplay">▶ Tái hiện trận đánh</button>':''}<button id="walkDetailClose2">Đóng thông tin</button></div>`;
  $('#walkDetail').hidden=false;$('#walkDetailClose2').onclick=walkCloseDetail;
  $('#walkDetailContent').querySelectorAll('[data-walk-resource-download]').forEach(btn=>btn.addEventListener('click',()=>downloadSavedResource((S.resources||[])[Number(btn.dataset.walkResourceDownload)])));
  $('#walkDetailContent').querySelectorAll('[data-play-video]').forEach(btn=>btn.addEventListener('click',()=>{const v=(S.videos||[]).find(x=>x.id===btn.dataset.playVideo);if(!v)return;const src=v.path?assetHref(v.path):(v.url||v.dataURL);if(!src){toast('Video này chưa có đường dẫn tệp.');return}const host=$('#walkVideoPlayer');host.innerHTML=`<video controls autoplay playsinline style="width:100%;max-height:42vh;background:#000;border-radius:10px" src="${esc(src)}"></video>`;const video=host.querySelector('video');const texture=new THREE.VideoTexture(video);texture.colorSpace=THREE.SRGBColorSpace;(W.tvScreens||[]).filter(screen=>screen.campaign===v.campaign).forEach(screen=>{screen.mesh.material.map=texture;screen.mesh.material.needsUpdate=true;});video.play().catch(error=>toast(`Không phát được video: ${error.message}`));}));
  if(document.pointerLockElement===$('#walkCanvas'))document.exitPointerLock?.();
}
function walkSpeak(it){
  if(!it)return;const txt=it.script||it.detail||it.text||it.title;
  if(!('speechSynthesis'in window)){toast('Trình duyệt không hỗ trợ đọc thuyết minh tự động.');return}
  try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(txt);u.lang='vi-VN';u.rate=Number(S.settings.rate)||1;const v=typeof pickVoice==='function'?pickVoice():null;if(v){u.voice=v;u.lang=v.lang||'vi-VN'}speechSynthesis.speak(u);}catch(e){toast('Không thể phát giọng đọc trên trình duyệt này.');}
}
function walkBattleSetPhase(phase){
  phase=Math.max(0,Math.min(5,phase));W.battlePhase=phase;
  const scenes=W.activeCampaign==='thanh'?WALK_THANH_SCENES:WALK_BATTLE_SCENES;
  const scene=scenes[phase];$('#walkBattleCount').textContent=`${W.activeCampaign==='thanh'?'NGỌC HỒI – ĐỐNG ĐA':'RẠCH GẦM – XOÀI MÚT'} · CẢNH ${phase+1} / 6`;
  $('#walkBattleTitle').textContent=scene.title;$('#walkBattleCaption').textContent=scene.caption;
  $$('#walkBattleTrack [data-battle-scene]').forEach((button,index)=>{button.classList.toggle('on',index===phase);button.classList.toggle('done',index<phase);button.setAttribute('aria-label',`Cảnh ${index+1}: ${scenes[index].title}`);button.title=scenes[index].title;});
  const pause=$('#walkBattlePanel [data-battle-control="pause"]');if(pause)pause.textContent=W.battlePaused?'Tiếp tục':'Tạm dừng';
}
function walkSeekBattle(phase){
  const duration=W.activeCampaign==='thanh'?3:4;
  W.battleElapsed=Math.max(0,Math.min(5,phase))*duration;W.battlePaused=false;W.battleRunning=true;
  if(W.activeCampaign==='thanh')walkBattleResetArmy();else walkBattleResetFleet();
  walkBattleSetPhase(phase);
}
function walkToggleBattlePause(){
  if(!W.battleRunning)return;W.battlePaused=!W.battlePaused;
  const button=$('#walkBattlePanel [data-battle-control="pause"]');if(button)button.textContent=W.battlePaused?'Tiếp tục':'Tạm dừng';
}
function walkStopBattle(){
  W.battleRunning=false;W.battlePaused=false;W.battleElapsed=0;$('#walkBattlePanel').hidden=true;$('#walk3d').removeAttribute('data-battle-running');
  Object.values(W.battleCampaignGroups).forEach(group=>{group.visible=true;});
  if(W.camera&&W.battleOriginalFov!==null){W.camera.fov=W.battleOriginalFov;W.camera.updateProjectionMatrix();W.battleOriginalFov=null;}
  walkBattleClearEffects();W.battleFleet.forEach(unit=>{unit.mesh.visible=unit.role!=='ambush-left'&&unit.role!=='ambush-right';unit.mesh.position.set(unit.startX,.14,unit.startZ);unit.mesh.rotation.z=0;unit.mesh.userData.battleHit=false;});
  W.battleArmy.forEach(unit=>{unit.mesh.visible=true;unit.mesh.position.set(unit.startX,walkBattleGroundHeight(unit.startX,unit.startZ,'thanh')+.035,unit.startZ);unit.mesh.rotation.y=unit.team==='taySon'?Math.PI:0;});
  W.ships.forEach(ship=>{ship.mesh.visible=ship.campaign===W.activeCampaign;ship.mesh.position.x=ship.bx;ship.mesh.position.z=ship.bz;});
  $('#walkPrompt').textContent='Kết thúc tái hiện. Hãy quan sát sa hình hoặc mở một hiện vật để xem nội dung chi tiết.';
}
function walkPlayBattle(){
  $('#walkDetail').hidden=true;walkStickReset();W.activeCampaign=W.current?.campaign||'xiem';W.battleRunning=true;W.battleStart=performance.now();W.battlePhase=-1;W.battlePaused=false;W.battleElapsed=0;
  W.battleGroup=W.battleCampaignGroups[W.activeCampaign]||W.battleGroup;
  W.ships.forEach(ship=>{ship.mesh.visible=ship.campaign===W.activeCampaign;if(ship.mesh.visible){ship.mesh.position.x=ship.bx;ship.mesh.position.z=ship.bz;}});
  Object.entries(W.battleCampaignGroups).forEach(([id,group])=>{group.visible=id===W.activeCampaign;});
  if(W.camera){
    if(W.battleOriginalFov===null)W.battleOriginalFov=W.camera.fov;
    W.camera.position.set(W.activeCampaign==='xiem'?-1.45:2.82,1.8,-10.8);W.yaw=W.activeCampaign==='xiem'?.22:0;W.pitch=-.38;
    W.camera.fov=window.innerWidth<760?88:58;W.camera.updateProjectionMatrix();walkApplyLook();
  }
  if(W.activeCampaign==='xiem'){
    $('#walkBattlePanel').hidden=false;$('#walk3d').dataset.battleRunning='true';
    walkBattleResetFleet();walkBattleSetPhase(0);$('#walkPrompt').textContent='Tái hiện trận Rạch Gầm – Xoài Mút · 24 giây';
  }else{
    $('#walkBattlePanel').hidden=false;$('#walk3d').dataset.battleRunning='true';
    walkBattleResetArmy();walkBattleSetPhase(0);$('#walkPrompt').textContent='Tái hiện chiến dịch Ngọc Hồi – Đống Đa · 18 giây';
  }
}
function walkUpdateBattle(now,dt){
  if(!W.battleRunning)return;
  if(W.activeCampaign==='xiem'){
    if(!W.battlePaused)W.battleElapsed+=dt;
    const t=W.battleElapsed,phase=Math.min(5,Math.floor(t/4));
    if(phase!==W.battlePhase)walkBattleSetPhase(phase);
    walkBattleUpdateFleet(t);walkBattleUpdateEffects(t);
    if(t>=24){W.battleRunning=false;W.battlePaused=false;$('#walkBattlePanel [data-battle-control="pause"]').textContent='Tạm dừng';$('#walkBattleTitle').textContent='Chiến thắng Rạch Gầm – Xoài Mút';$('#walkBattleCaption').textContent='Phần lớn quân Xiêm bị đánh tan; số còn lại tháo chạy. Trận đánh kết thúc trong chưa đầy một ngày.';$('#walkPrompt').textContent='Tái hiện hoàn tất · Chọn “Xem lại” để phát lại.';}
    return;
  }
  if(!W.battlePaused)W.battleElapsed+=dt;
  const t=W.battleElapsed,phase=Math.min(5,Math.floor(t/3));
  if(phase!==W.battlePhase)walkBattleSetPhase(phase);
  walkBattleUpdateThanh(t);walkBattleUpdateEffects(t);
  if(t>=18){W.battleRunning=false;W.battlePaused=false;$('#walkBattleTitle').textContent='Chiến thắng Ngọc Hồi – Đống Đa';$('#walkBattleCaption').textContent='Trưa mùng 5 Tết Kỷ Dậu, quân Tây Sơn giải phóng Thăng Long; quân Thanh tan rã và Tôn Sĩ Nghị bỏ chạy.';$('#walkPrompt').textContent='Tái hiện hoàn tất · Chọn “Xem lại” để phát lại.';}
}
function walkStartLoop(){if(W.loopRunning)return;W.loopRunning=true;W.last=performance.now();requestAnimationFrame(walkLoop);}
function walkLoop(now){
  if(!W.ready||!W.active){W.loopRunning=false;return;}
  requestAnimationFrame(walkLoop);
  if(now-W.last<1000/30)return;
  const dt=Math.min(.05,Math.max(0,(now-W.last)/1000));W.last=now;
  walkMove(dt);walkUpdatePrompt(now);walkUpdateBattle(now,dt);
  W.renderer.render(W.scene,W.camera);
}

  walkMakeUI();
}
