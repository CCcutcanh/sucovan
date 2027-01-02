import { ease, mix } from './museum-artwork.js';

export function createWalkWorld(context) {
  const {W, THREE, WALK_TYPES, S, MODEL_DISPLAY_CONFIG, $, $$, assetHref, ART, FILM_N, filmFrame, isGalleryImage, isDocumentImage, GALLERY_SLOTS, VIDEO_POSITIONS, MAX_GALLERY_IMAGES, MAX_DOCUMENT_IMAGES, MAX_DOCUMENT_SETS, toast} = context;
function walkMaterial(color,roughness=.72,metalness=.02,extra={}){return new THREE.MeshStandardMaterial(Object.assign({color,roughness,metalness},extra));}
function walkBox(w,h,d,mat,x,y,z,opts={}){
  const mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);mesh.position.set(x,y,z);mesh.castShadow=opts.cast!==false;mesh.receiveShadow=true;(opts.parent||W.scene).add(mesh);
  if(opts.solid)W.solids.push({minX:x-w/2,maxX:x+w/2,minZ:z-d/2,maxZ:z+d/2});
  return mesh;
}
function walkCylinder(rt,rb,h,mat,x,y,z,opts={}){
  const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,opts.seg||20),mat);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;(opts.parent||W.scene).add(m);return m;
}
function walkSphere(r,mat,x,y,z,scale={x:1,y:1,z:1},parent=W.scene){const m=new THREE.Mesh(new THREE.SphereGeometry(r,18,12),mat);m.position.set(x,y,z);m.scale.set(scale.x,scale.y,scale.z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}
function walkFloorTexture(kind){
  const c=document.createElement('canvas');c.width=256;c.height=256;const x=c.getContext('2d');
  if(kind==='grass'){
    x.fillStyle='#304b32';x.fillRect(0,0,256,256);for(let i=0;i<360;i++){x.strokeStyle=i%3?'#476644':'#233f2d';x.lineWidth=1;x.beginPath();let px=(i*47)%256,py=(i*83)%256;x.moveTo(px,py);x.lineTo(px+5,py-3);x.stroke();}
  }else if(kind==='stone'){
    x.fillStyle='#352924';x.fillRect(0,0,256,256);for(let r=0;r<8;r++)for(let col=0;col<4;col++){const xx=col*66+(r%2)*32,yy=r*32;x.strokeStyle='#514039';x.lineWidth=2;x.strokeRect(xx+2,yy+2,62,28);x.fillStyle=(r+col)%2?'#3b2d27':'#40312a';x.fillRect(xx+3,yy+3,60,26);}
  }else if(kind==='marble'){
    x.fillStyle='#3e2e28';x.fillRect(0,0,256,256);for(let r=0;r<4;r++)for(let col=0;col<4;col++){x.fillStyle=(r+col)%2?'#514039':'#45342d';x.fillRect(col*64+2,r*64+2,60,60);x.strokeStyle='#765e42';x.lineWidth=1;x.strokeRect(col*64+2,r*64+2,60,60);}
  }else{
    x.fillStyle='#2c1715';x.fillRect(0,0,256,256);for(let r=0;r<8;r++){x.fillStyle=r%2?'#47251f':'#3b1c19';x.fillRect(0,r*32,256,30);x.strokeStyle='#5b3026';x.lineWidth=1;x.beginPath();x.moveTo(0,r*32+2);x.lineTo(256,r*32+2);x.stroke();for(let col=0;col<3;col++){x.beginPath();x.moveTo(col*90+(r%2)*20,r*32+5);x.lineTo(col*90+(r%2)*20,r*32+28);x.stroke();}}
  }
  const tex=new THREE.CanvasTexture(c);tex.wrapS=tex.wrapT=THREE.RepeatWrapping;tex.repeat.set(3,3);tex.colorSpace=THREE.SRGBColorSpace;return tex;
}
function walkFloor(w,d,x,z,kind){const mat=new THREE.MeshStandardMaterial({map:walkFloorTexture(kind),roughness:.86});const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),mat);m.rotation.x=-Math.PI/2;m.position.set(x,.015,z);m.receiveShadow=true;W.scene.add(m);return m;}
function walkWallH(z,x1,x2,mat,depth=.28,height=6.6){const w=x2-x1;if(w<=0)return;walkBox(w,height,depth,mat,(x1+x2)/2,height/2,z,{solid:true});}
function walkWallV(x,z1,z2,mat,depth=.28,height=6.6){const d=z2-z1;if(d<=0)return;walkBox(depth,height,d,mat,x,height/2,(z1+z2)/2,{solid:true});}
function walkPointLight(x,y,z,color=0xffc677,intensity=2.2,dist=9){const p=new THREE.PointLight(color,intensity,dist,2);p.position.set(x,y,z);p.castShadow=false;W.scene.add(p);return p;}
function walkLabelTexture(title,sub,bg='#321716'){
  const c=document.createElement('canvas');c.width=1024;c.height=256;const g=c.getContext('2d');g.fillStyle=bg;g.fillRect(0,0,1024,256);g.strokeStyle='#d7b56b';g.lineWidth=8;g.strokeRect(12,12,1000,232);g.strokeStyle='#735127';g.lineWidth=2;g.strokeRect(28,28,968,200);g.textAlign='center';g.fillStyle='#f2d890';g.font='bold 48px "Be Vietnam Pro", Arial, sans-serif';g.fillText(title,512,112,930);g.fillStyle='#e5d2ad';g.font='28px "Be Vietnam Pro", Arial, sans-serif';g.fillText(sub||'BẢO TÀNG TƯƠNG TÁC',512,170,940);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;
}
function walkSign(title,sub,x,y,z,yaw,bg,size){
  const root=new THREE.Group();root.position.set(x,y,z);root.rotation.y=yaw;const mat=new THREE.MeshBasicMaterial({map:walkLabelTexture(title,sub,bg),side:THREE.DoubleSide});const m=new THREE.Mesh(new THREE.PlaneGeometry(size?.w||2.65,size?.h||.66),mat);root.add(m);W.scene.add(root);return root;
}
function walkSconce(x,y,z,yaw){
  const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=yaw;
  const gold=walkMaterial(0xb78c47,.4,.45),warm=new THREE.MeshStandardMaterial({color:0xffc15d,emissive:0xff871e,emissiveIntensity:2.0,roughness:.35});
  const bar=walkBox(.16,.35,.13,gold,0,0,0,{parent:g,cast:false});bar.rotation.z=.2;
  walkSphere(.09,warm,0,-.24,.015,{x:1,y:1.4,z:1},g);W.scene.add(g);walkPointLight(x,y-.2,z,0xffb457,1.55,7);
}
function walkGateway(x,z,alongZ){
  const bronze=walkMaterial(0xb58a49,.35,.58),dark=walkMaterial(0x302017,.56,.3),stone=walkMaterial(0x6d5136,.62,.28);
  const post=alongZ?[.42,4.05,.5]:[.5,4.05,.42],header=alongZ?[.5,.38,4.45]:[4.45,.38,.5];
  const postOffset=2.03;
  for(const side of [-1,1]){
    const px=alongZ?x:x+side*postOffset,pz=alongZ?z+side*postOffset:z;
    walkBox(...post,stone,px,2.03,pz);walkBox(...(alongZ?[.56,.16,.62]:[.62,.16,.56]),bronze,px,3.96,pz);
    walkBox(...(alongZ?[.18,.08,.18]:[.18,.08,.18]),bronze,px,4.16,pz);
  }
  walkBox(...header,bronze,x,4.17,z);
  const crest=new THREE.Mesh(new THREE.OctahedronGeometry(.36,0),bronze);crest.position.set(x,4.55,z);crest.scale.set(alongZ?1:.8,.72,alongZ?.8:1);W.scene.add(crest);
  const medallion=new THREE.Mesh(new THREE.CylinderGeometry(.16,.16,.08,16),dark);medallion.position.set(x,4.55,z);medallion.rotation.set(alongZ?0:Math.PI/2,0,alongZ?Math.PI/2:0);W.scene.add(medallion);
}
function walkPlanter(x,z){
  const ceramic=walkMaterial(0x793b2e,.34,.36),rim=walkMaterial(0xc19a59,.34,.54),soil=walkMaterial(0x211912,.96,.02),leaf=walkMaterial(0x315d3d,.78,.03);
  walkCylinder(.4,.28,.62,ceramic,x,.34,z,{seg:16});walkCylinder(.43,.4,.12,rim,x,.69,z,{seg:20});walkCylinder(.35,.35,.035,soil,x,.77,z,{seg:16});
  walkCylinder(.055,.07,.66,walkMaterial(0x59402b,.84,.02),x,.98,z,{seg:8});
  for(let i=0;i<9;i++){
    const angle=i*Math.PI*2/9,radius=i%2?.25:.16;
    const frond=walkSphere(.23,leaf,x+Math.cos(angle)*radius,1.28+(i%3)*.08,z+Math.sin(angle)*radius,{x:.62,y:1.55,z:.56});
    frond.rotation.z=Math.cos(angle)*-.52;frond.rotation.x=Math.sin(angle)*.45;
  }
  walkSphere(.25,leaf,x,1.55,z,{x:.8,y:1.45,z:.8});
}
function walkPillar(x,z,mat){walkBox(.5,6.45,.5,mat,x,3.225,z);walkBox(.72,.22,.72,mat,x,6.46,z);walkBox(.67,.18,.67,mat,x,.1,z);}
function walkTrimRoom(cx,cz,mat,w=12.2,d=12.2){
  [.92,6.4].forEach(y=>{
    walkBox(w,.16,.14,mat,cx,y,cz-d/2+.12);walkBox(w,.16,.14,mat,cx,y,cz+d/2-.12);
    walkBox(.14,.16,d,mat,cx-w/2+.12,y,cz);walkBox(.14,.16,d,mat,cx+w/2-.12,y,cz);
  });
}
function walkChainBarrier(cx,cz,axis){
  const iron=walkMaterial(0x34383b,.32,.78),cap=walkMaterial(0xb8bec2,.24,.82);
  const span=11.2,segments=5;
  for(let i=0;i<=segments;i++){
    const offset=-span/2+span*i/segments;
    const x=cx+(axis==='x'?offset:0),z=cz+(axis==='z'?offset:0);
    walkCylinder(.105,.14,.78,iron,x,.39,z,{seg:18});
    walkCylinder(.16,.16,.09,cap,x,.79,z,{seg:20});
    walkCylinder(.19,.19,.09,iron,x,.09,z,{seg:20});
  }
  for(let i=0;i<segments;i++){
    const a=-span/2+span*i/segments,b=-span/2+span*(i+1)/segments;
    const x1=cx+(axis==='x'?a:0),z1=cz+(axis==='z'?a:0);
    const x2=cx+(axis==='x'?b:0),z2=cz+(axis==='z'?b:0);
    const points=[];
    for(let k=0;k<=16;k++){
      const t=k/16;
      const sag=.23*Math.sin(Math.PI*t);
      points.push(new THREE.Vector3(x1+(x2-x1)*t,.58-sag,z1+(z2-z1)*t));
    }
    const curve=new THREE.CatmullRomCurve3(points);
    const chain=new THREE.Mesh(new THREE.TubeGeometry(curve,24,.035,8,false),iron);
    chain.castShadow=true;W.scene.add(chain);
    // Small connecting rings make the barrier read as linked iron chain.
    for(let k=1;k<8;k++){
      const t=k/8, sag=.23*Math.sin(Math.PI*t);
      const ring=walkCylinder(.045,.045,.035,cap,x1+(x2-x1)*t,.58-sag,z1+(z2-z1)*t,{seg:10});
      ring.rotation.z=axis==='x'?Math.PI/2:0;
    }
  }
}
function walkBuildArchitecture(){
  const hallMat=walkMaterial(0xf5f4ef,.82,.01),roomMat=walkMaterial(0xf8f8f5,.86,.01),trim=walkMaterial(0xb18a4e,.38,.45),dark=walkMaterial(0x292724,.85,.04);
  walkFloor(14,14,0,0,'marble');
  walkFloor(12,12,-14,0,'wood');walkFloor(23,12,19.5,0,'stone');walkFloor(12,12,0,-14,'wood');walkFloor(12,12,0,14,'wood');
  // Four sides of the central hall, each with a generous open doorway.
  walkWallH(-7,-7,-1.85,hallMat);walkWallH(-7,1.85,7,hallMat);walkWallH(7,-7,-1.85,hallMat);walkWallH(7,1.85,7,hallMat);
  walkWallV(-7,-7,-1.85,hallMat);walkWallV(-7,1.85,7,hallMat);walkWallV(7,-7,-1.85,hallMat);walkWallV(7,1.85,7,hallMat);
  // Gallery walls: doorway faces east, toward the main hall.
  walkWallV(-20,-6,6,roomMat);walkWallH(-6,-20,-8,roomMat);walkWallH(6,-20,-8,roomMat);
  walkWallV(-8,-6,-1.85,roomMat);walkWallV(-8,1.85,6,roomMat);
  // Artifact room: doorway faces west.
  walkWallV(31,-6,6,roomMat);walkWallH(-6,8,31,roomMat);walkWallH(6,8,31,roomMat);
  walkWallV(8,-6,-1.85,roomMat);walkWallV(8,1.85,6,roomMat);
  // Battle room: doorway faces south.
  walkWallV(-6,-20,-8,roomMat);walkWallV(6,-20,-8,roomMat);walkWallH(-20,-6,6,roomMat);
  walkWallH(-8,-6,-1.85,roomMat);walkWallH(-8,1.85,6,roomMat);
  // Document room: doorway faces north.
  walkWallV(-6,8,20,roomMat);walkWallV(6,8,20,roomMat);walkWallH(20,-6,6,roomMat);
  walkWallH(8,-6,-1.85,roomMat);walkWallH(8,1.85,6,roomMat);
  // Architectural lintels over the entrances and gilded pillars.
  walkBox(.36,.32,4.2,trim,-8,5.52,0);walkBox(.36,.32,4.2,trim,8,5.52,0);
  walkBox(4.2,.32,.36,trim,0,5.52,-8);walkBox(4.2,.32,.36,trim,0,5.52,8);
  [[-7,-7],[-7,7],[7,-7],[7,7]].forEach(([x,z])=>walkPillar(x,z,trim));
  walkGateway(-8,0,true);walkGateway(8,0,true);walkGateway(0,-8,false);walkGateway(0,8,false);
  [[-5.35,-5.35],[-5.35,5.35],[5.35,-5.35],[5.35,5.35]].forEach(([x,z])=>walkPlanter(x,z));
  // Dải phân cách giữa hai khu: cột trụ kim loại và dây xích võng.
  //walkChainBarrier(-14,0,'x');
  //walkChainBarrier(0,-14,'z');walkChainBarrier(0,14,'z');
  //walkSign('SẢNH TRUNG TÂM','RẠCH GẦM – XOÀI MÚT · 1785',0,3.1,-6.82,0,'#3a2119');
  walkSign('PHÒNG HÌNH ẢNH','TRANH · ẢNH · ĐỒ HỌA',-8.05,5.05,0,Math.PI/2,'#4b1719');
  walkSign('PHÒNG HIỆN VẬT','MÔ HÌNH 3D',8.05,5.05,0,-Math.PI/2,'#263039');
  walkSign('PHÒNG CHIẾU PHIM','VIDEO TƯ LIỆU LỊCH SỬ',0,5.05,-8.04,0,'#173d38');
  walkSign('PHÒNG TƯ LIỆU','VĂN BẢN · ĐÁNH GIÁ',0,5.05,8.04,Math.PI,'#422c1d');
  // Biển hộp tải tài liệu treo trực tiếp trên tường phía trong phòng tư liệu.
  walkSign('📥 KHO TÀI LIỆU','TẢI XUỐNG TƯ LIỆU THAM KHẢO',0,3.45,19.78,Math.PI,'#3d3326');
  // Invisible hit surface aligned with the wall sign, so E/click opens the resource cabinet.
  const cabinet={id:'museum-resource-cabinet',type:'tailieu',title:'📥 Tải tài liệu',date:'Kho tài liệu của bảo tàng',origin:'Chọn tệp để tải xuống',detail:'Kho tài liệu dùng chung cho khách tham quan.',text:'',isResourceCabinet:true};
  const cabinetHit=new THREE.Mesh(new THREE.PlaneGeometry(3.4,1.9),new THREE.MeshBasicMaterial({transparent:true,opacity:0.001,side:THREE.DoubleSide,depthWrite:false}));
  cabinetHit.position.set(0,3.45,19.69);cabinetHit.rotation.y=Math.PI;cabinetHit.userData.item=cabinet;W.scene.add(cabinetHit);W.targets.push(cabinetHit);
  walkTrimRoom(-14,0,trim);walkTrimRoom(19.5,0,trim,23.2,12.2);walkTrimRoom(0,-14,trim);walkTrimRoom(0,14,trim);
  // Low decorative panels, ceiling beams and wall sconces add a gallery-like scale.
  const panel=walkMaterial(0xe6e3db,.78,.01),panel2=walkMaterial(0xd5d1c7,.78,.01);
  [-14,19.5].forEach(cx=>{[-4.5,-1.5,1.5,4.5].forEach(z=>walkBox(.12,2.1,.92,panel,cx<0?-19.78:30.78,1.15,z));[-4,0,4].forEach(z=>walkSconce(cx<0?-19.72:30.72,4.45,z,cx<0?Math.PI/2:-Math.PI/2));});
  [-14,14].forEach(cz=>{[-4.5,-1.5,1.5,4.5].forEach(x=>walkBox(.92,2.1,.12,panel,x,1.15,cz<0?-19.78:19.78));[-4,0,4].forEach(x=>walkSconce(x,4.45,cz<0?-19.72:19.72,cz<0?0:Math.PI));});
  // Floor medallion in the hall.
  const med=walkCylinder(2.15,2.15,.06,trim,0,.08,0,{seg:48});med.rotation.x=0;
  const med2=walkCylinder(1.82,1.82,.065,dark,0,.115,0,{seg:48});
  const med3=walkCylinder(1.5,1.5,.07,walkMaterial(0x6c4426,.62,.2),0,.15,0,{seg:48});
  for(let i=0;i<8;i++){const a=i*Math.PI/4;walkSphere(.06,trim,Math.cos(a)*1.27,.2,Math.sin(a)*1.27,{x:1,y:.4,z:1});}
  walkPointLight(-3.5,3.5,-3.5,0xffcf84,2.0,12);walkPointLight(3.5,3.5,-3.5,0xffcf84,2.0,12);walkPointLight(-3.5,3.5,3.5,0xffcf84,2.0,12);walkPointLight(3.5,3.5,3.5,0xffcf84,2.0,12);
  // Trần nền trắng sáng, có các dải LED dài chạy dọc theo từng phòng.
  const ceiling=walkMaterial(0xfafaf7,.92,.0,{side:THREE.DoubleSide});
  [[0,0,14,14],[-14,0,12,12],[19.5,0,23,12],[0,-14,12,12],[0,14,12,12]].forEach(([x,z,w,d])=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),ceiling);m.rotation.x=Math.PI/2;m.position.set(x,6.45,z);W.scene.add(m);});
  const ledMat=new THREE.MeshStandardMaterial({color:0xffffff,emissive:0xdff3ff,emissiveIntensity:2.4,roughness:.25});
  [[0,0,10.5,.075],[0,0,.075,10.5],[-14,0,9.3,.075],[-14,0,.075,9.3],[19.5,0,20.3,.075],[19.5,0,.075,9.3],[0,-14,9.3,.075],[0,-14,.075,9.3],[0,14,9.3,.075],[0,14,.075,9.3]].forEach(([x,z,w,d])=>walkBox(w,.035,d,ledMat,x,6.38,z,{cast:false}));
  [[-14,0],[19.5,0],[0,-14],[0,14],[0,0]].forEach(([x,z])=>{walkPointLight(x,5.9,z,0xe7f5ff,1.8,11)});
  W.rooms=[
    {id:'gallery',minX:-20,maxX:-7,minZ:-6,maxZ:6,label:WALK_TYPES.gallery.label},
    {id:'artifacts',minX:7,maxX:31,minZ:-6,maxZ:6,label:WALK_TYPES.artifacts.label},
    {id:'battle',minX:-6,maxX:6,minZ:-20,maxZ:-7,label:WALK_TYPES.battle.label},
    {id:'documents',minX:-6,maxX:6,minZ:7,maxZ:20,label:WALK_TYPES.documents.label},
    {id:'hall',minX:-7.4,maxX:7.4,minZ:-7.4,maxZ:7.4,label:'Sảnh trung tâm'}
  ];
}
function walkTextureForItem(it){
  const c=document.createElement('canvas');c.width=1024;c.height=768;const g=c.getContext('2d');g.fillStyle='#e5d6b3';g.fillRect(0,0,c.width,c.height);
  g.fillStyle='#45291c';g.fillRect(18,18,988,732);g.fillStyle='#ead8a8';g.fillRect(34,34,956,700);
  const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;
  function drawImageFit(img){
    g.fillStyle='#e6d8bd';g.fillRect(48,48,928,672);
    const maxW=890,maxH=635,ar=img.width/img.height;let w=maxW,h=maxH;
    if(ar>maxW/maxH){h=maxW/ar}else{w=maxH*ar}g.drawImage(img,(1024-w)/2,(672-h)/2+48,w,h);tex.needsUpdate=true;
  }
  function drawMissingImage(){
    g.fillStyle='#382317';g.textAlign='center';g.font='bold 34px "Be Vietnam Pro",Arial,sans-serif';
    g.fillText(it.title||'Không tìm thấy ảnh',512,350,880);g.font='23px "Be Vietnam Pro",Arial,sans-serif';
    g.fillText('Kiểm tra tên file trong thư mục images',512,398,880);tex.needsUpdate=true;
  }
  if(it.img){const img=new Image();img.onload=()=>drawImageFit(img);img.onerror=()=>{console.error(`Không tải được ảnh "${it.img}" của hiện vật "${it.title}".`);drawMissingImage()};img.src=assetHref(it.img);}
  else if(it.art&&ART[it.art]){
    const svg=ART[it.art]();const url=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml;charset=utf-8'}));const img=new Image();img.onload=()=>{drawImageFit(img);URL.revokeObjectURL(url)};img.onerror=()=>URL.revokeObjectURL(url);img.src=url;
  }else{
    g.fillStyle='#382317';g.font='bold 42px Arial, sans-serif';g.fillText(it.title||'TƯ LIỆU LỊCH SỬ',62,100,890);
    g.strokeStyle='#b89554';g.lineWidth=3;g.beginPath();g.moveTo(62,126);g.lineTo(962,126);g.stroke();
    const body=String(it.text||it.detail||'Tư liệu trưng bày trong bảo tàng ảo').replace(/\s+/g,' ');g.fillStyle='#4a3925';g.font='27px Arial, sans-serif';let y=178,line='',words=body.split(' ');for(const word of words){if(g.measureText(line+' '+word).width>875){if(line)g.fillText(line,62,y);y+=39;line=word;if(y>665)break}else line+=(line?' ':'')+word;}if(line&&y<=665)g.fillText(line,62,y);tex.needsUpdate=true;
  }
  return tex;
}
function walkCreatePicture(it,pos,yaw,w=2.5,h=1.85){
  const root=new THREE.Group();root.position.set(pos[0],pos[1],pos[2]);root.rotation.y=yaw;root.userData.item=it;
  const gold=walkMaterial(0xc5a05c,.36,.52),dark=walkMaterial(0x21150f,.58,.22);
  walkBox(w+.22,.13,.15,gold,0,h/2+.09,0,{parent:root});walkBox(w+.22,.13,.15,gold,0,-h/2-.09,0,{parent:root});
  walkBox(.13,h+.35,.15,gold,-w/2-.045,0,0,{parent:root});walkBox(.13,h+.35,.15,gold,w/2+.045,0,0,{parent:root});
  walkBox(w+.05,h+.13,.05,dark,0,0,-.045,{parent:root});
  const mat=new THREE.MeshBasicMaterial({map:walkTextureForItem(it),side:THREE.DoubleSide});const plane=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mat);plane.position.z=.035;plane.castShadow=false;root.add(plane);
  const label=new THREE.Mesh(new THREE.PlaneGeometry(w+.15,.42),new THREE.MeshBasicMaterial({map:walkLabelTexture(it.title,it.date||'TƯ LIỆU TRƯNG BÀY','#362018'),side:THREE.DoubleSide}));label.position.set(0,-h/2-.44,.04);root.add(label);
  W.scene.add(root);W.targets.push(root);return root;
}
function walkBuildGallery(){
  const items=S.items.filter(isGalleryImage),hungItems=items.filter(it=>GALLERY_SLOTS.some(slot=>slot.id===it.gallerySlot));
  if(!items.length)return;
  if(items.length>hungItems.length)console.warn(`${items.length-hungItems.length} ảnh không được treo vì đã đủ ${MAX_GALLERY_IMAGES} vị trí.`);
  hungItems.forEach(it=>{
    const slot=GALLERY_SLOTS.find(candidate=>candidate.id===it.gallerySlot);
    walkCreatePicture(it,slot.position,slot.yaw,2.25,1.68);
  });
  walkSign('CẢI CÁCH LÊ THÁNH TÔNG','THẾ KỈ XV',-14,4.2,-5.8,2*Math.PI,'#4a1718');
  walkSign('CẢI CÁCH HỒ QUÝ LY','1400-1407',-14,4.2,5.8,Math.PI,'#273c32');
}
function walkPedestal(x,z,label,subtitle='HIỆN VẬT MÔ PHỎNG',facing=1){
  const stone=walkMaterial(0xaaa18c,.5,.24),gold=walkMaterial(0xb88b43,.35,.5),black=walkMaterial(0x3b2921,.58,.22);
  walkCylinder(.95,.95,.18,black,x,.24,z,{seg:32});walkCylinder(.81,.9,.12,gold,x,.39,z,{seg:32});walkBox(1.36,.95,1.36,stone,x,.91,z);walkBox(1.48,.09,1.48,gold,x,1.43,z);walkBox(1.48,.14,1.48,black,x,1.54,z);
  const placard=new THREE.Mesh(new THREE.PlaneGeometry(1.35,.36),new THREE.MeshBasicMaterial({map:walkLabelTexture(label,subtitle,'#2c2924'),side:THREE.DoubleSide}));placard.rotation.y=facing<0?Math.PI:0;placard.position.set(x,1.8,z+.7*facing);W.scene.add(placard);
}
function walkModelCannon(root){
  const rustCanvas=document.createElement('canvas');rustCanvas.width=512;rustCanvas.height=256;
  const ctx=rustCanvas.getContext('2d'),gradient=ctx.createLinearGradient(0,0,0,256);
  gradient.addColorStop(0,'#55473a');gradient.addColorStop(.34,'#806341');gradient.addColorStop(.62,'#493d33');gradient.addColorStop(1,'#735239');
  ctx.fillStyle=gradient;ctx.fillRect(0,0,512,256);
  for(let i=0;i<900;i++){
    const x=(i*197)%512,y=(i*113)%256,r=2+(i*17)%13;
    ctx.fillStyle=i%3===0?'rgba(157,104,55,.42)':i%3===1?'rgba(35,39,37,.42)':'rgba(194,151,93,.28)';
    ctx.beginPath();ctx.ellipse(x,y,r,r*(.28+(i%5)*.12),(i%7)*.2,0,Math.PI*2);ctx.fill();
  }
  const rustTexture=new THREE.CanvasTexture(rustCanvas);rustTexture.colorSpace=THREE.SRGBColorSpace;
  rustTexture.wrapS=rustTexture.wrapT=THREE.RepeatWrapping;rustTexture.repeat.set(2.2,1);
  const iron=walkMaterial(0x8c795e,.94,.36,{map:rustTexture,bumpMap:rustTexture,bumpScale:.065});
  const darkIron=walkMaterial(0x423b32,.82,.48),wood=walkMaterial(0x38271d,.74,.08);
  const saddle=walkMaterial(0x514337,.88,.16),brass=walkMaterial(0x8a7047,.66,.42);
  // The heavy, corroded tube rests on fixed timber saddles rather than a modern wheeled carriage.
  walkBox(2.25,.16,.76,wood,0,.09,0,{parent:root});
  for(const x of [-.68,.68]){
    walkBox(.34,.38,.58,saddle,x,.34,0,{parent:root});
    walkBox(.38,.07,.62,brass,x,.55,0,{parent:root});
  }
  const profile=[[0,-1.28],[.11,-1.28],[.18,-1.2],[.205,-1.04],[.18,-.88],[.17,-.65],[.175,-.25],[.185,.3],[.205,.68],[.24,.83],[.245,.98],[.22,1.05],[.165,1.02],[.15,.94],[.145,.74],[.14,-.9],[0,-.92]];
  const barrel=new THREE.Mesh(new THREE.LatheGeometry(profile.map(([r,y])=>new THREE.Vector2(r,y)),40),iron);
  barrel.position.set(.02,.78,0);barrel.rotation.z=-Math.PI/2;barrel.castShadow=true;barrel.receiveShadow=true;root.add(barrel);
  for(const x of [-.92,-.72,.56,.78]){
    const band=new THREE.Mesh(new THREE.TorusGeometry(x>.5?.205:.19,.035,10,36),darkIron);
    band.position.set(x,.78,0);band.rotation.y=Math.PI/2;band.castShadow=true;root.add(band);
  }
  const muzzle=new THREE.Mesh(new THREE.CircleGeometry(.145,32),darkIron);
  muzzle.position.set(1.025,.78,0);muzzle.rotation.y=Math.PI/2;root.add(muzzle);
  const bore=new THREE.Mesh(new THREE.CircleGeometry(.09,32),walkMaterial(0x111312,.98,.06));
  bore.position.set(1.027,.78,0);bore.rotation.y=Math.PI/2;root.add(bore);
  [-1,1].forEach(side=>{
    const trunnion=walkCylinder(.13,.13,.42,darkIron,0,.69,side*.24,{parent:root,seg:24});
    trunnion.rotation.x=Math.PI/2;
    const collar=walkCylinder(.17,.17,.055,brass,0,.69,side*.29,{parent:root,seg:24});
    collar.rotation.x=Math.PI/2;
  });
  const cascabel=walkSphere(.14,iron,-1.16,.78,0,{x:1.15,y:.9,z:.9},root);
  walkCylinder(.07,.07,.16,darkIron,-1.27,.78,0,{parent:root,seg:16}).rotation.z=Math.PI/2;
}
function walkModelBoat(root){
  const hull=walkMaterial(0x572a22,.4,.45),trim=walkMaterial(0xb48b4b,.38,.5),cloth=walkMaterial(0xf0dfb7,.88,.02,{side:THREE.DoubleSide});
  walkBox(2.15,.27,.7,hull,0,.15,0,{parent:root});walkBox(1.7,.18,.55,trim,0,.29,0,{parent:root});
  const mast=walkCylinder(.055,.07,1.45,trim,0,1.02,0,{parent:root});
  const sail=new THREE.Mesh(new THREE.PlaneGeometry(.72,.9),cloth);sail.position.set(.28,1.18,.03);root.add(sail);
  const flag=new THREE.Mesh(new THREE.PlaneGeometry(.42,.2,1,1),new THREE.MeshStandardMaterial({color:0xa3262e,side:THREE.DoubleSide}));flag.position.set(.22,1.66,0);root.add(flag);
  walkBox(.55,.14,.45,hull,0,.46,.18,{parent:root});
}
function walkModelStatue(root){
  const bronze=walkMaterial(0x946c40,.42,.42),bronzeLight=walkMaterial(0xb28750,.4,.42),
    gold=walkMaterial(0xc29a59,.34,.48),patina=walkMaterial(0x725335,.52,.3),
    face=walkMaterial(0x98724f,.46,.32),faceLight=walkMaterial(0xac8864,.44,.3),
    dark=walkMaterial(0x39291f,.58,.14),eye=walkMaterial(0xd0bd99,.44,.12);
  [bronze,bronzeLight,gold,patina,face,faceLight,dark,eye].forEach(material=>{material.side=THREE.DoubleSide;});
  const sphere=(material,x,y,z,sx,sy,sz)=>{
    const mesh=new THREE.Mesh(new THREE.SphereGeometry(1,32,24),material);
    mesh.position.set(x,y,z);mesh.scale.set(sx,sy,sz);mesh.castShadow=true;mesh.receiveShadow=true;root.add(mesh);return mesh;
  };
  const tube=(material,points,radius,segments=24)=>{
    const curve=new THREE.CatmullRomCurve3(points.map(point=>new THREE.Vector3(...point)));
    const mesh=new THREE.Mesh(new THREE.TubeGeometry(curve,segments,radius,8,false),material);
    mesh.castShadow=true;mesh.receiveShadow=true;root.add(mesh);return mesh;
  };
  const bar=(material,a,b,radius)=>{
    const start=new THREE.Vector3(...a),end=new THREE.Vector3(...b),direction=end.clone().sub(start);
    const mesh=new THREE.Mesh(new THREE.CylinderGeometry(radius,radius,direction.length(),16),material);
    mesh.position.copy(start.add(end).multiplyScalar(.5));
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),direction.normalize());
    mesh.castShadow=true;mesh.receiveShadow=true;root.add(mesh);return mesh;
  };
  const lathe=(material,profile,position)=>{
    const mesh=new THREE.Mesh(new THREE.LatheGeometry(profile.map(point=>new THREE.Vector2(point[0],point[1])),40),material);
    mesh.position.set(...position);mesh.castShadow=true;mesh.receiveShadow=true;root.add(mesh);return mesh;
  };
  const portraitHead=()=>{
    const geometry=new THREE.SphereGeometry(1,48,36),positions=geometry.attributes.position;
    for(let i=0;i<positions.count;i++){
      const x=positions.getX(i),y=positions.getY(i),z=positions.getZ(i);
      const jaw=Math.max(.76,Math.min(1,1+(y+.25)*.22));
      positions.setXYZ(i,x*.34*jaw,1.78+y*.34,z*.285+.02+Math.max(0,-y)*.055);
    }
    positions.needsUpdate=true;geometry.computeVertexNormals();geometry.computeBoundingSphere();
    const mesh=new THREE.Mesh(geometry,face);
    mesh.castShadow=true;mesh.receiveShadow=true;root.add(mesh);
  };

  // A tapered, sculpted cuirass replaces the earlier stacked-ball silhouette.
  const cuirass=lathe(patina,[[0,.35],[.42,.35],[.49,.46],[.64,.69],[.67,.81],[.61,.94],[.48,1.07],[.36,1.2],[.3,1.33],[0,1.34]],[0,0,0]);
  cuirass.scale.set(.94,1,.94);
  const mantle=sphere(bronze,0,.7,-.22,.72,.43,.34);mantle.rotation.z=Math.PI;
  for(const side of [-1,1]){
    const pauldron=sphere(bronzeLight,side*.51,.99,-.005,.3,.22,.37);pauldron.rotation.z=side*-.15;
    sphere(patina,side*.56,.91,.19,.22,.23,.22);
    for(let row=0;row<3;row++)for(let col=0;col<3;col++){
      const x=side*(.4+col*.075),y=.85+row*.09;
      sphere(gold,x,y,.385-Math.abs(x)*.16,.018,.018,.012);
    }
  }
  const breastShape=new THREE.Shape();
  breastShape.moveTo(-.34,1.04);
  breastShape.bezierCurveTo(-.25,1.13,-.12,1.17,0,1.15);
  breastShape.bezierCurveTo(.12,1.17,.25,1.13,.34,1.04);
  breastShape.bezierCurveTo(.32,.82,.18,.66,0,.61);
  breastShape.bezierCurveTo(-.18,.66,-.32,.82,-.34,1.04);
  const breastplate=new THREE.Mesh(new THREE.ExtrudeGeometry(breastShape,{depth:.065,bevelEnabled:true,bevelSegments:3,steps:1,bevelSize:.045,bevelThickness:.035,curveSegments:12}),bronzeLight);
  breastplate.material.side=THREE.DoubleSide;breastplate.material.needsUpdate=true;
  breastplate.position.z=.59;breastplate.castShadow=true;breastplate.receiveShadow=true;root.add(breastplate);
  tube(gold,[[-.35,.65,.69],[-.23,.76,.745],[0,.59,.755],[.23,.76,.745],[.35,.65,.69]],.018,36);
  tube(patina,[[-.3,1.04,.72],[-.2,1.105,.76],[0,1.12,.77],[.2,1.105,.76],[.3,1.04,.72]],.012,28);
  tube(gold,[[0,.66,.755],[0,.78,.785],[0,.94,.785],[0,1.08,.75]],.012,24);
  sphere(gold,0,.72,.775,.045,.055,.023);
  for(let row=0;row<3;row++)for(let col=-2;col<=2;col++){
    const x=col*.105,y=.81+row*.105;
    sphere(gold,x,y,.755-Math.abs(x)*.12,.018,.018,.012);
  }
  // Neck rises naturally from a layered, flared collar.
  lathe(bronzeLight,[[.27,1.13],[.34,1.18],[.35,1.27],[.3,1.34],[.27,1.43],[0,1.43]],[0,0,0]);
  lathe(patina,[[.3,1.18],[.36,1.2],[.37,1.25],[.3,1.28],[0,1.28]],[0,0,0]);
  tube(gold,[[-.3,1.23,.08],[-.2,1.14,.31],[0,1.11,.38],[.2,1.14,.31],[.3,1.23,.08]],.027,32);

  // Bronze facial planes, cheekbones and chin give the portrait a distinct expression.
  portraitHead();
  for(const side of [-1,1]){
    sphere(faceLight,side*.35,1.78,.035,.07,.12,.075);
    sphere(bronzeLight,side*.35,1.78,.09,.018,.065,.016);
    sphere(faceLight,side*.15,1.91,.257,.09,.052,.043);
    sphere(dark,side*.15,1.93,.291,.07,.029,.02);
    sphere(eye,side*.15,1.93,.306,.05,.021,.014);
    sphere(dark,side*.15,1.93,.319,.018,.022,.011);
    sphere(gold,side*.155,1.938,.329,.006,.007,.005);
    tube(bronzeLight,[[side*.245,1.99,.266],[side*.18,2.02,.285],[side*.095,2.015,.299]],.017,14);
    sphere(faceLight,side*.22,1.74,.24,.095,.072,.05);
  }
  tube(faceLight,[[0,1.99,.285],[0,1.88,.322],[0,1.77,.36]],.037,20);
  sphere(faceLight,0,1.75,.37,.065,.045,.045);
  sphere(faceLight,-.045,1.738,.365,.04,.03,.032);sphere(faceLight,.045,1.738,.365,.04,.03,.032);
  sphere(dark,0,1.748,.394,.016,.011,.012);
  for(const side of [-1,1]){
    tube(dark,[[0,1.645,.345],[side*.09,1.68,.36],[side*.19,1.67,.33],[side*.255,1.635,.29]],.031,22);
    tube(bronzeLight,[[side*.035,1.565,.335],[side*.12,1.555,.35],[side*.19,1.575,.32]],.01,14);
  }
  tube(dark,[[-.105,1.575,.335],[0,1.56,.355],[.105,1.575,.335]],.01,18);
  sphere(face,0,1.49,.19,.13,.065,.1);

  // Domed ceremonial helmet with a fitted brow band, cheek plates and plume.
  const dome=new THREE.Mesh(new THREE.SphereGeometry(1,40,28,0,Math.PI*2,0,Math.PI/2),bronze);
  dome.position.set(0,2.08,-.005);dome.scale.set(.43,.43,.37);dome.castShadow=true;dome.receiveShadow=true;root.add(dome);
  const rim=new THREE.Mesh(new THREE.TorusGeometry(.405,.045,12,48),gold);
  rim.rotation.x=Math.PI/2;rim.position.set(0,2.085,.005);root.add(rim);
  tube(bronzeLight,[[-.36,2.12,.15],[-.25,2.17,.3],[0,2.19,.37],[.25,2.17,.3],[.36,2.12,.15]],.045,40);
  tube(gold,[[-.34,2.16,.17],[-.22,2.22,.3],[0,2.24,.35],[.22,2.22,.3],[.34,2.16,.17]],.014,36);
  for(let i=-2;i<=2;i++){
    const x=i*.135;
    walkBox(.085,.105,.045,gold,x,2.18,.335,{parent:root});
    walkBox(.052,.045,.018,patina,x,2.18,.363,{parent:root});
    sphere(gold,x,2.255,.27,.018,.018,.018);
  }
  for(const side of [-1,1]){
    const guard=sphere(bronze,side*.37,1.78,.015,.105,.29,.18);guard.rotation.z=side*.15;
    tube(gold,[[side*.39,1.99,.08],[side*.43,1.84,.19],[side*.42,1.65,.22],[side*.32,1.52,.25]],.024,28);
    sphere(gold,side*.42,2.03,.08,.035,.035,.035);
    for(let i=0;i<3;i++)sphere(gold,side*(.34+i*.035),1.72-i*.09,.175,.018,.018,.018);
  }
  const plume=new THREE.Mesh(new THREE.CylinderGeometry(.075,.13,.62,20,8),bronzeLight);
  plume.position.set(0,2.53,-.055);plume.rotation.z=-.06;plume.castShadow=true;root.add(plume);
  sphere(gold,0,2.25,-.025,.16,.055,.14);
  tube(gold,[[0,2.28,.085],[0,2.45,.06],[0,2.68,.035],[0,2.83,.015]],.014,28);
  walkCylinder(.16,.16,.045,gold,0,2.26,-.025,{parent:root,seg:24});
}
function walkModelBicycle(root){
  const iron=walkMaterial(0x383e3c,.38,.66),wood=walkMaterial(0x81522b,.7,.1);
  const wheel1=new THREE.Mesh(new THREE.TorusGeometry(.42,.035,8,28),iron);wheel1.position.set(-.72,.48,0);wheel1.rotation.y=Math.PI/2;root.add(wheel1);
  const wheel2=wheel1.clone();wheel2.position.x=.72;root.add(wheel2);
  const cyl=(a,b,r=.035)=>{const v=new THREE.Vector3().subVectors(new THREE.Vector3(...b),new THREE.Vector3(...a));const m=walkCylinder(r,r,v.length(),wood,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,{parent:root,seg:8});m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v.normalize());};
  cyl([-.72,.48,0],[-.15,.88,0]);cyl([-.15,.88,0],[.1,.48,0]);cyl([.1,.48,0],[-.72,.48,0]);cyl([-.15,.88,0],[.72,.48,0]);cyl([.1,.48,0],[.72,.48,0]);cyl([-.22,.92,0],[.02,.92,0]);cyl([.7,.8,0],[.85,.83,0]);
  walkBox(.4,.12,.3,wood,-.18,1.05,0,{parent:root});
}
function walkModelGun(root){
  const wood=walkMaterial(0x684323,.68,.08),iron=walkMaterial(0x34383b,.32,.68);
  walkBox(1.15,.12,.16,wood,-.48,.19,0,{parent:root});
  walkBox(.42,.09,.13,wood,.18,.19,0,{parent:root});
  const barrel=walkCylinder(.028,.028,1.55,iron,.92,.21,0,{parent:root,seg:12});barrel.rotation.z=Math.PI/2;
  walkBox(.1,.16,.08,wood,-.04,.11,0,{parent:root});
  const trigger=new THREE.Mesh(new THREE.TorusGeometry(.09,.012,6,14,Math.PI),iron);
  trigger.position.set(-.12,.1,0);trigger.rotation.z=Math.PI;root.add(trigger);
}
function walkModelGeneric(root,it){
  const metal=walkMaterial(0x8c7958,.38,.55),dark=walkMaterial(0x3d2b1c,.6,.22);
  if(it.art==='coc-bach-dang')walkModelBachDangStakes(root);
  else if(/thuyền|thuyen|tàu|tau|sông|song/i.test(it.title+' '+it.art))walkModelBoat(root);
  else if(/co-tay-son|la-co/i.test(it.art||'')||/lá cờ|la co/i.test(it.title||''))walkModelTaySonFlag(root);
  else if(/tượng|tuong|tướng|tuong-quan|quan/i.test(it.title+' '+it.art))walkModelStatue(root);
  else if(/xe|bicycle|thồ|tho/i.test(it.title+' '+it.art))walkModelBicycle(root);
  else if(/súng|sung|điểu thương|dieu thuong/i.test(it.title+' '+it.art))walkModelGun(root);
  else if(/bia|stele/i.test(it.title+' '+it.art)){
    walkBox(.92,1.55,.24,metal,0,.86,0,{parent:root});walkBox(1.12,.16,.4,dark,0,.08,0,{parent:root});
  }else if(/luật|luat/i.test(it.title+' '+it.art)){
    walkBox(.82,.14,.6,dark,0,.08,0,{parent:root});walkBox(.78,.1,.56,metal,0,.2,0,{parent:root});
  }else if(/tiền|tien|giấy|giay/i.test(it.title+' '+it.art)){
    walkBox(.84,.035,.58,metal,0,.05,0,{parent:root});
  }
  else if(/bếp|bep/i.test(it.title+' '+it.art)){
    walkBox(1.35,.35,1.05,dark,0,.17,0,{parent:root});walkBox(1.1,.16,.82,metal,0,.42,0,{parent:root});
    const fire=new THREE.MeshStandardMaterial({color:0xff7a19,emissive:0xff4d00,emissiveIntensity:1.8});walkSphere(.19,fire,0,.65,0,{x:1.25,y:.75,z:1.25},root);
  }else if(/gươm|guom|kiếm|kiem/i.test(it.title+' '+it.art)){
    walkCylinder(.06,.08,1.8,metal,0,1,0,{parent:root});walkBox(.5,.08,.12,dark,0,.35,0,{parent:root});
  }else walkModelCannon(root);
}
function walkModelBachDangStakes(root){
  const wood=walkMaterial(0x51331f,.88,.04);
  walkBox(1.18,.12,.82,wood,0,.08,0,{parent:root});
  for(let row=0;row<3;row++)for(let column=0;column<3;column++){
    const x=(column-1)*.34,z=(row-1)*.25;
    const stake=walkCylinder(.025,.075,1.55,wood,x,.88,z,{parent:root,seg:8});
    stake.rotation.z=(column-1)*-.06;
  }
}
function walkModelTaySonFlag(root){
  const pole=walkMaterial(0x49301d,.66,.16),brass=walkMaterial(0xb28a45,.42,.58);
  walkCylinder(.055,.075,3.05,pole,0,1.52,0,{parent:root,seg:20});
  walkCylinder(.09,.07,.12,brass,0,.13,0,{parent:root,seg:20});
  walkSphere(.105,brass,0,3.1,0,{x:1,y:1.2,z:1},root);
  for(const y of [.32,2.78])walkCylinder(.073,.073,.06,brass,0,y,0,{parent:root,seg:20});
  const flagCanvas=document.createElement('canvas');flagCanvas.width=512;flagCanvas.height=320;
  const g=flagCanvas.getContext('2d');g.fillStyle='#e1bb43';g.fillRect(0,0,512,320);
  g.fillStyle='#fff2c6';
  for(let x=8;x<504;x+=28){
    for(const y of [8,312]){g.beginPath();g.ellipse(x,y,12,10,0,0,Math.PI*2);g.fill();}
  }
  for(let y=20;y<300;y+=28){
    for(const x of [8,504]){g.beginPath();g.ellipse(x,y,10,12,0,0,Math.PI*2);g.fill();}
  }
  g.fillStyle='#d71920';g.fillRect(34,36,444,248);
  g.strokeStyle='#f4cf57';g.lineWidth=7;g.strokeRect(39,41,434,238);
  g.fillStyle='#f6cf4a';g.beginPath();g.arc(256,160,68,0,Math.PI*2);g.fill();
  const flagTexture=new THREE.CanvasTexture(flagCanvas);flagTexture.colorSpace=THREE.SRGBColorSpace;
  const geometry=new THREE.PlaneGeometry(1.82,1.14,20,12),positions=geometry.attributes.position;
  for(let i=0;i<positions.count;i++){
    const x=positions.getX(i),y=positions.getY(i),u=(x+0.91)/1.82,v=(y+0.57)/1.14;
    positions.setZ(i,.13*u*Math.sin(u*Math.PI*2+v*1.1));
  }
  positions.needsUpdate=true;geometry.computeVertexNormals();
  const cloth=new THREE.Mesh(geometry,new THREE.MeshStandardMaterial({map:flagTexture,roughness:.92,metalness:.01,side:THREE.DoubleSide}));
  cloth.position.set(.98,2.24,.015);cloth.castShadow=true;cloth.receiveShadow=true;root.add(cloth);
  const hem=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
    new THREE.Vector3(.08,2.81,.02),new THREE.Vector3(.98,2.81,.02),new THREE.Vector3(1.88,2.81,.02)
  ]),24,.018,8,false),brass);root.add(hem);
  const lowerHem=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
    new THREE.Vector3(.08,1.67,.02),new THREE.Vector3(.98,1.67,.02),new THREE.Vector3(1.88,1.67,.02)
  ]),24,.018,8,false),brass);root.add(lowerHem);
  for(let i=0;i<8;i++){
    const tassel=walkCylinder(.012,.012,.13,brass,.12+i*.25,1.59,.02,{parent:root,seg:8});
    tassel.rotation.z=.08;
  }
}
function walkBuildArtifacts(){
  walkBuildConfiguredDisplays(MODEL_DISPLAY_CONFIG.artifacts);
  walkSign('HIỆN VẬT CÁC CUỘC CẢI CÁCH LỚN TRONG LỊCH SỬ VIỆT NAM','THẾ KỈ THỨ XIV-XIX',30.65,5.05,-4,-Math.PI/2,'#4a1718');
  walkSign('HIỆN VẬT CÁC CUỘC CẢI CÁCH LỚN TRONG LỊCH SỬ VIỆT NAM','THẾ KỈ THỨ XIV-XIX',30.65,5.05,4,-Math.PI/2,'#273c32');
}

function walkCannonCarriage(root){
  const wood=walkMaterial(0x684323,.68,.08),iron=walkMaterial(0x34383b,.32,.68);
  walkBox(.58,.12,1.22,wood,0,.12,0,{parent:root});
  [-.24,.24].forEach(x=>walkBox(.1,.2,1.15,wood,x,.28,0,{parent:root}));
  walkBox(.34,.14,.28,wood,0,.42,-.3,{parent:root});walkBox(.34,.14,.28,wood,0,.42,.3,{parent:root});
  const axle=walkCylinder(.055,.055,.86,iron,0,.29,0,{parent:root,seg:12});axle.rotation.z=Math.PI/2;
  [-.43,.43].forEach(x=>{
    const wheel=new THREE.Mesh(new THREE.TorusGeometry(.27,.045,8,24),wood);wheel.position.set(x,.29,0);wheel.rotation.y=Math.PI/2;wheel.castShadow=true;wheel.receiveShadow=true;root.add(wheel);
    const hub=walkCylinder(.075,.075,.12,iron,x,.29,0,{parent:root,seg:16});hub.rotation.z=Math.PI/2;
  });
}
function walkLoadGLB(path,target,height,color,metalness,roughness,fallback,options={}){
  const loader=new THREE.GLTFLoader();
  if(THREE.MeshoptDecoder)loader.setMeshoptDecoder(THREE.MeshoptDecoder);
  loader.load(new URL(path,location.href).href,gltf=>{
    const model=gltf.scene,fitAxis=options.fitAxis||'y';
    (options.removeNodeNames||[]).forEach(name=>model.getObjectByName(name)?.removeFromParent());
    model.rotation.set(options.rotationX||0,options.rotationY||0,options.rotationZ||0);
    const sourceBox=new THREE.Box3().setFromObject(model),size=sourceBox.getSize(new THREE.Vector3()),axisSize=size[fitAxis];
    if(!Number.isFinite(axisSize)||axisSize<=0){
      const error=new Error(`Model ${path} không có kích thước hợp lệ.`);
      console.error(error);fallback();toast(error.message);return;
    }
    model.scale.setScalar(height/axisSize);
    const fittedBox=new THREE.Box3().setFromObject(model),center=fittedBox.getCenter(new THREE.Vector3());
    model.position.set(-center.x,-fittedBox.min.y+(options.baseOffset||0),-center.z);
    const material=options.preserveMaterials?null:options.carriage
      ?new THREE.MeshStandardMaterial({color:0x815840,emissive:0x1d1008,emissiveIntensity:.12,roughness:.92,metalness:.16})
      :walkMaterial(color,roughness,metalness);
    model.traverse(node=>{
      if(!node.isMesh)return;
      node.castShadow=true;node.receiveShadow=true;
      if(node.geometry&&!node.geometry.getAttribute('normal'))node.geometry.computeVertexNormals();
      if(material)node.material=material;
    });
    target.add(model);
    if(options.carriage)walkCannonCarriage(target);
  },undefined,error=>{
    console.error(`Không tải được model 3D ${path}.`,error);
    fallback();
    toast(`Không tải được ${path}; đang dùng mô hình dự phòng.`);
  });
}
function walkBuildConfiguredDisplays(displays){
  displays.forEach(display=>{
    const item=S.items.find(it=>it.id===display.id)||{
      id:display.id,type:'daocu',title:display.title,date:'Mô hình minh họa',
      origin:'Mô hình 3D minh họa',detail:`${display.title} được trưng bày dưới dạng mô hình 3D.`,
      script:`Đây là ${display.title.toLowerCase()}, được giới thiệu qua mô hình 3D.`,
      question:'Quan sát mô hình và nêu điểm nổi bật của hiện vật này.'
    };
    const [x,y,z]=display.position;
    walkPedestal(x,z,item.title||display.title,display.subtitle,display.labelFacing);
    const model=new THREE.Group();
    model.position.set(x,y,z);model.rotation.set(...display.rotation);model.scale.setScalar(display.scale);
    model.userData.item=item;W.scene.add(model);
    walkLoadGLB(display.path,model,display.height,0x765333,.48,.62,()=>walkModelGeneric(model,item),{preserveMaterials:true});
    W.targets.push(model);walkPointLight(x,y+display.height+.35,z,0xffd39a,1.0,5.5);
  });
}
function walkBuildStatueDisplays(){
  walkBuildConfiguredDisplays(MODEL_DISPLAY_CONFIG.statues);
  MODEL_DISPLAY_CONFIG.artifacts.forEach(({position})=>walkPointLight(position[0],4.7,position[2],0xffd39a,1.0,5.5));
  const postMat=walkMaterial(0xc49a51,.26,.7);
  [[9.3,-5.55],[13.2,-5.55],[17.1,-5.55],[21,-5.55],[24.9,-5.55],[29.4,-5.55],[9.3,5.55],[13.2,5.55],[17.1,5.55],[21,5.55],[24.9,5.55],[29.4,5.55]].forEach(([x,z])=>{
    walkCylinder(.055,.07,.68,postMat,x,.34,z,{seg:12});walkSphere(.12,postMat,x,.72,z,{x:1,y:1,z:1});
  });
}

function walkBattleGroundHeight(x,z,campaign){
  const edge=Math.min(1,Math.abs(z)/5.8);
  const ridgeA=Math.exp(-((x+1.25)**2/1.1+(z+1.5)**2/3.2)),ridgeB=Math.exp(-((x-1.15)**2/1.2+(z-.75)**2/3.8));
  const elevation=campaign==='thanh'?ridgeA*.62+ridgeB*.42:Math.max(0,Math.abs(z)-.8)*.085;
  return .02+edge*.08+elevation+Math.sin(x*2.1+z*.6)*.012+Math.cos(x*.9-z*1.4)*.01;
}
function walkBattleGround(group,groundColor,campaign){
  const canvas=document.createElement('canvas');canvas.width=canvas.height=512;const context=canvas.getContext('2d');
  context.fillStyle='#ffffff';context.fillRect(0,0,512,512);
  const flecks=['rgba(229,216,184,.07)','rgba(32,42,31,.09)','rgba(120,103,71,.09)','rgba(238,229,198,.05)'];
  for(let i=0;i<2800;i++){
    const x=(i*97)%512,y=(i*193)%512,size=1+(i%3);
    context.fillStyle=flecks[i%flecks.length];context.fillRect(x,y,size,size*.65);
  }
  const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;
  const geometry=new THREE.PlaneGeometry(5.92,11.82,36,64),positions=geometry.attributes.position,colors=[];
  const lowColor=new THREE.Color(groundColor),highColor=new THREE.Color(campaign==='thanh'?0x8d8165:0x7a8466);
  for(let i=0;i<positions.count;i++){
    const x=positions.getX(i),z=-positions.getY(i),height=walkBattleGroundHeight(x,z,campaign);
    const edge=Math.min(1,Math.abs(z)/5.8),ridgeA=Math.exp(-((x+1.25)**2/1.1+(z+1.5)**2/3.2)),ridgeB=Math.exp(-((x-1.15)**2/1.2+(z-.75)**2/3.8));
    const elevation=campaign==='thanh'?ridgeA*.62+ridgeB*.42:Math.max(0,Math.abs(z)-.8)*.085;
    positions.setZ(i,height);
    const tint=lowColor.clone().lerp(highColor,Math.min(1,elevation/.62+edge*.2));colors.push(tint.r,tint.g,tint.b);
  }
  geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));geometry.computeVertexNormals();
  const surface=new THREE.Mesh(geometry,new THREE.MeshStandardMaterial({map:texture,vertexColors:true,roughness:.98,side:THREE.DoubleSide}));
  surface.rotation.x=-Math.PI/2;surface.position.y=.02;surface.receiveShadow=true;group.add(surface);
  // Thành đất quanh sa bàn: kéo mép địa hình xuống sát sàn, để mô hình là một khối đặc chứ không phải tấm phẳng lơ lửng.
  const segX=36,segZ=64,perimeter=[],vertexAt=(ix,iz)=>iz*(segX+1)+ix;
  for(let iz=0;iz<=segZ;iz++)perimeter.push(vertexAt(0,iz));
  for(let ix=1;ix<=segX;ix++)perimeter.push(vertexAt(ix,segZ));
  for(let iz=segZ-1;iz>=0;iz--)perimeter.push(vertexAt(segX,iz));
  for(let ix=segX-1;ix>=1;ix--)perimeter.push(vertexAt(ix,0));
  const skirtVertices=[],skirtIndices=[];
  perimeter.forEach(index=>{
    const x=positions.getX(index),z=-positions.getY(index),top=positions.getZ(index)+.02;
    skirtVertices.push(x,top,z,x,0,z);
  });
  perimeter.forEach((_,order)=>{
    const next=(order+1)%perimeter.length,a=order*2,b=a+1,c=next*2,d=c+1;
    skirtIndices.push(a,b,c,b,d,c);
  });
  const skirtGeometry=new THREE.BufferGeometry();
  skirtGeometry.setAttribute('position',new THREE.Float32BufferAttribute(skirtVertices,3));
  skirtGeometry.setIndex(skirtIndices);skirtGeometry.computeVertexNormals();
  const skirt=new THREE.Mesh(skirtGeometry,new THREE.MeshStandardMaterial({color:new THREE.Color(groundColor).multiplyScalar(.55),roughness:.96,metalness:.02,side:THREE.DoubleSide}));
  skirt.receiveShadow=true;group.add(skirt);
  // Bệ gỗ mỏng dưới chân sa bàn, tạo điểm tiếp xúc rõ với sàn.
  walkBox(6.12,.09,12.02,new THREE.MeshStandardMaterial({color:0x2f241a,roughness:.82,metalness:.05}),0,.045,0,{parent:group});
}
function walkBattleTree(group,x,z,size=1){
  const bark=walkMaterial(0x554a38,.92,.01),canopy=walkMaterial(0x465440,.97,.01);
  walkCylinder(.035*size,.055*size,.34*size,bark,x,.17*size,z,{parent:group,seg:6});
  const crownGeometry=new THREE.IcosahedronGeometry(.24*size,1);
  const crown=new THREE.Mesh(crownGeometry,canopy);crown.position.set(x,.48*size,z);crown.scale.set(1.05,1.3,.92);crown.castShadow=true;group.add(crown);
  const crown2=new THREE.Mesh(crownGeometry,canopy);crown2.position.set(x+.13*size,.58*size,z-.05*size);crown2.scale.set(.78,1.05,.84);crown2.castShadow=true;group.add(crown2);
}
function walkBattleLabel(group,text,x,z,bg='#3a3026',width=1.05){
  const root=new THREE.Group();root.position.set(x,.46,z);
  const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=256;const context=canvas.getContext('2d');
  context.fillStyle=bg;context.fillRect(0,0,1024,256);context.strokeStyle='#d7b56b';context.lineWidth=8;context.strokeRect(10,10,1004,236);
  context.fillStyle='#f5e4b3';context.font='bold 68px Georgia';context.textAlign='center';context.textBaseline='middle';context.fillText(text,512,128,950);
  const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;
  const plate=new THREE.Mesh(new THREE.PlaneGeometry(width,.42),new THREE.MeshBasicMaterial({map:texture,side:THREE.DoubleSide}));
  plate.rotation.x=-Math.PI/2;root.add(plate);group.add(root);
}
function walkBattleBoat(group,x,z,color){
  const boat=new THREE.Group();boat.position.set(x,.14,z);boat.scale.set(.48,.48,.48);
  const team=color==='xiem'?'xiem':'tayson';
  const mats=group.userData.battleBoatMats||(group.userData.battleBoatMats={
    xiem:{hull:walkMaterial(0x7f302b,.58,.16),trim:walkMaterial(0xb99455,.45,.36),sail:walkMaterial(0xe8d6b5,.92,.02,{side:THREE.DoubleSide}),flag:walkMaterial(0xb3262e,.68,.08,{side:THREE.DoubleSide})},
    tayson:{hull:walkMaterial(0x244d62,.48,.28),trim:walkMaterial(0xc39b58,.42,.4),sail:walkMaterial(0xd5d9ca,.9,.02,{side:THREE.DoubleSide}),flag:walkMaterial(0xa3262e,.6,.12,{side:THREE.DoubleSide})}
  });
  const material=mats[team];
  const hullShape=new THREE.Shape();hullShape.moveTo(-.78,0);hullShape.quadraticCurveTo(-.65,-.22,-.3,-.2);hullShape.lineTo(.48,-.16);hullShape.quadraticCurveTo(.78,0,.48,.16);hullShape.lineTo(-.48,.18);hullShape.quadraticCurveTo(-.7,.14,-.78,0);
  const hullGeometry=new THREE.ExtrudeGeometry(hullShape,{depth:.2,bevelEnabled:true,bevelSegments:2,steps:1,bevelSize:.035,bevelThickness:.025});hullGeometry.translate(0,0,-.1);hullGeometry.rotateX(-Math.PI/2);
  const hull=new THREE.Mesh(hullGeometry,material.hull);hull.position.y=.08;hull.castShadow=true;boat.add(hull);
  walkBox(1.02,.09,.34,material.trim,-.02,.22,0,{parent:boat});
  walkBox(.3,.2,.28,material.hull,-.3,.34,0,{parent:boat});
  walkCylinder(.035,.045,.72,material.trim,-.05,.62,0,{parent:boat,seg:8});
  const sailShape=new THREE.Shape();sailShape.moveTo(0,0);sailShape.lineTo(.34,.54);sailShape.lineTo(.36,0);sailShape.closePath();
  const sail=new THREE.Mesh(new THREE.ShapeGeometry(sailShape),material.sail);sail.position.set(-.08,.34,.025);boat.add(sail);
  const pennant=new THREE.Mesh(new THREE.PlaneGeometry(.25,.13),material.flag);pennant.position.set(.02,.93,.025);boat.add(pennant);
  const wake=new THREE.Mesh(new THREE.CircleGeometry(.44,20),new THREE.MeshBasicMaterial({color:0xc4e2df,transparent:true,opacity:.17,depthWrite:false}));wake.rotation.x=-Math.PI/2;wake.position.set(-.42,.025,0);wake.scale.set(1,.23,1);boat.add(wake);
  boat.userData.team=team;group.add(boat);return boat;
}
function walkRiverRelief(group){
  const water=new THREE.Shape();water.moveTo(-2.92,-.78);water.bezierCurveTo(-1.8,-1.02,-1.3,-.28,-.22,-.38);water.bezierCurveTo(.92,-.49,1.62,-.9,2.92,-.62);water.lineTo(2.92,.66);water.bezierCurveTo(1.8,.42,.93,.94,-.13,.82);water.bezierCurveTo(-1.32,.72,-1.82,.23,-2.92,.48);water.closePath();
  const riverGeometry=new THREE.ShapeGeometry(water,24);riverGeometry.rotateX(-Math.PI/2);
  const river=new THREE.Mesh(riverGeometry,new THREE.MeshPhysicalMaterial({color:0x557d83,roughness:.27,metalness:.12,clearcoat:.36,clearcoatRoughness:.3}));river.position.y=.12;river.receiveShadow=true;group.add(river);
  const shoal=new THREE.Shape();shoal.moveTo(-.9,-.1);shoal.quadraticCurveTo(-.6,-.34,-.1,-.3);shoal.quadraticCurveTo(.55,-.26,.95,-.02);shoal.quadraticCurveTo(.63,.28,.08,.3);shoal.quadraticCurveTo(-.58,.28,-.9,-.1);shoal.closePath();
  const islandGeometry=new THREE.ShapeGeometry(shoal,20);islandGeometry.rotateX(-Math.PI/2);
  const island=new THREE.Mesh(islandGeometry,walkMaterial(0x58634c,.98,.01));island.position.set(.55,.145,-.04);island.receiveShadow=true;group.add(island);
  [[-2.5,-1.32],[-1.55,-1.5],[1.55,-1.43],[2.5,-1.22],[-2.35,1.38],[1.9,1.42]].forEach(([x,z],i)=>walkBattleTree(group,x,z,.8+(i%2)*.1));
  walkBattleLabel(group,'RẠCH GẦM',-2.15,-.92,'#3a3026',1.45);
  walkBattleLabel(group,'XOÀI MÚT',2.12,.91,'#3a3026',1.45);
  walkBattleLabel(group,'CÙ LAO THỚI SƠN',.55,-.02,'#3d4638',1.8);
  walkBattleLabel(group,'KIM SƠN',-2.0,2.2,'#4b4437',1.15);
  walkBattleLabel(group,'BÌNH ĐỨC',1.9,-2.05,'#4b4437',1.25);
  W.battleGroup=group;W.battleFleet=[];W.battleShots=[];W.battleEffects=[];W.battleMuzzles=[];
  const addBoat=(x,z,team,role,index,heading)=>{
    const mesh=walkBattleBoat(group,x,z,team);mesh.rotation.y=heading;mesh.userData.role=role;mesh.userData.slot=index;
    W.battleFleet.push({mesh,team,role,index,startX:x,startZ:z});return mesh;
  };
  for(let i=0;i<8;i++)addBoat(1.12+(i%4)*.43,-.28+Math.floor(i/4)*.55,'xiem','fleet',i,Math.PI);
  addBoat(-2.35,.06,'tayson','decoy',0,0);
  for(let i=0;i<3;i++){
    const z=-.34+i*.34;
    const left=addBoat(-2.72,z,'tayson','ambush-left',i,0);left.visible=false;
    const right=addBoat(2.72,z,'tayson','ambush-right',i,Math.PI);right.visible=false;
  }
  [-1,1].forEach(side=>{
    const cannonZ=side*1.33,cannon=new THREE.Group();
    // Hạ pháo xuống đúng mặt đất thay vì lơ lửng trên sa bàn.
    cannon.position.set(0,walkBattleGroundHeight(0,cannonZ,'xiem')+.012,cannonZ);
    cannon.rotation.y=side<0?Math.PI/2:-Math.PI/2;cannon.scale.setScalar(.34);walkModelCannon(cannon);group.add(cannon);
    const flash=new THREE.Mesh(new THREE.SphereGeometry(.16,12,10),new THREE.MeshBasicMaterial({color:0xffb33b,transparent:true,opacity:0,depthWrite:false}));
    flash.position.set(0,.55,side*.98);group.add(flash);W.battleMuzzles.push(flash);
  });
}
function walkBattleBurst(position,startAt=0){
  if(!W.battleGroup)return;
  const root=new THREE.Group();root.position.copy(position);root.position.y=Math.max(position.y,walkBattleGroundHeight(position.x,position.z,W.activeCampaign)+.14);W.battleGroup.add(root);
  const add=(color,size,x,y,z)=>{
    const material=new THREE.MeshBasicMaterial({color,transparent:true,opacity:0,depthWrite:false});
    const mesh=new THREE.Mesh(new THREE.SphereGeometry(size,10,8),material);mesh.position.set(x,y,z);root.add(mesh);return mesh;
  };
  const fire=[add(0xff7a19,.12,-.06,.12,0),add(0xffc04a,.09,.04,.18,.03),add(0xe94b22,.1,.08,.1,-.04)];
  const smoke=[add(0x68635c,.1,-.08,.28,0),add(0x79736a,.12,.08,.37,.03),add(0x494945,.095,0,.48,-.02)];
  const ring=new THREE.Mesh(new THREE.TorusGeometry(.12,.018,5,18),new THREE.MeshBasicMaterial({color:0xffc04a,transparent:true,opacity:0,depthWrite:false}));ring.rotation.x=Math.PI/2;root.add(ring);
  W.battleEffects.push({root,fire,smoke,ring,startAt,duration:2.5});
}
function walkBattleClearEffects(){
  W.battleEffects.forEach(effect=>{effect.root.parent?.remove(effect.root);effect.root.traverse(node=>{node.material?.dispose();node.geometry?.dispose();});});
  W.battleShots.forEach(shot=>{shot.mesh.parent?.remove(shot.mesh);shot.mesh.material?.dispose();shot.mesh.geometry?.dispose();});
  W.battleEffects=[];W.battleShots=[];W.battleMuzzles.forEach(muzzle=>{muzzle.material.opacity=0;muzzle.scale.setScalar(.01);});
}
function walkBattleBuildShots(){
  if(!W.battleGroup)return;walkBattleClearEffects();
  const targets=W.battleFleet.filter(unit=>unit.team==='xiem'&&unit.role==='fleet');
  targets.slice(0,6).forEach((unit,index)=>{
    const side=index%2?1:-1,mesh=new THREE.Mesh(new THREE.SphereGeometry(.065,10,8),new THREE.MeshBasicMaterial({color:0xffd875,transparent:true,opacity:0}));
    mesh.visible=false;W.battleGroup.add(mesh);
    W.battleShots.push({mesh,unit,side,startAt:13.1+index*.43,duration:.48,hit:false});
  });
}
function walkBattleResetFleet(){
  W.battleFleet.forEach(unit=>{unit.mesh.visible=unit.role!=='ambush-left'&&unit.role!=='ambush-right';unit.mesh.position.set(unit.startX,.14,unit.startZ);unit.mesh.rotation.z=0;unit.mesh.userData.battleHit=false;});
  walkBattleBuildShots();
}
function walkBattleResetArmy(){
  walkBattleClearEffects();W.battleSiegeTriggered=false;
  W.battleArmy.forEach(unit=>{unit.mesh.visible=true;unit.mesh.position.set(unit.startX,walkBattleGroundHeight(unit.startX,unit.startZ,'thanh')+.035,unit.startZ);unit.mesh.rotation.y=unit.team==='taySon'?Math.PI:0;});
}
function walkBattleUpdateEffects(t){
  W.battleEffects=W.battleEffects.filter(effect=>{
    const age=t-effect.startAt;if(age<0)return true;
    if(age>=effect.duration){effect.root.parent?.remove(effect.root);effect.root.traverse(node=>{node.material?.dispose();node.geometry?.dispose();});return false;}
    const life=age/effect.duration,fade=Math.min(1,age*7,Math.max(0,(1-life)*4));
    effect.fire.forEach((mesh,index)=>{mesh.material.opacity=.92*fade;mesh.position.y=.1+life*(.48+index*.06);mesh.scale.setScalar(1+life*.55);});
    effect.smoke.forEach((mesh,index)=>{mesh.material.opacity=.48*fade;mesh.position.y=.26+life*(.95+index*.12);mesh.scale.setScalar(.7+life*1.3);});
    effect.ring.material.opacity=.6*(1-life);effect.ring.scale.setScalar(.7+life*3.2);
    return true;
  });
  W.battleShots.forEach(shot=>{
    const age=t-shot.startAt;if(age<0||age>shot.duration){shot.mesh.visible=false;return;}
    shot.mesh.visible=true;const p=ease(age/shot.duration),origin=new THREE.Vector3(-.88,.38,shot.side*1.28),target=shot.unit.mesh.position.clone();target.y=.3;
    shot.mesh.position.lerpVectors(origin,target,p);shot.mesh.material.opacity=Math.sin(p*Math.PI);
    if(p>=1&&!shot.hit){shot.hit=true;shot.unit.mesh.userData.battleHit=true;walkBattleBurst(target,shot.startAt+shot.duration);}
  });
  const volley=t>=13.05&&t<16.2?Math.max(0,Math.sin((t-13.05)*Math.PI*2.4)):0;
  W.battleMuzzles.forEach((muzzle,index)=>{muzzle.material.opacity=volley*(index? .72:1);muzzle.scale.setScalar(.01+volley*.9);});
}
function walkBattleUpdateFleet(t){
  const decoy=ease((t-4)/1.5),retreat=ease((t-5.5)/1.1),block=ease((t-7.4)/1.8),retreatEnemy=ease((t-16)/2.2);
  W.battleFleet.forEach(unit=>{
    const {mesh,role,index}=unit;let x=unit.startX,z=unit.startZ;
    if(role==='decoy')x=mix(-2.35,mix(-.55,-2.72,retreat),decoy);
    if(role==='fleet'){
      const column=index%4,row=Math.floor(index/4),start=1.12+column*.43;
      x=mix(start,-.55+column*.3,ease((t-4.2)/4));z=-.28+row*.55+Math.sin(t*2+index)*.018;
      x=mix(x,2.9+column*.18,retreatEnemy);
      const sink=index<6?ease((t-(16.2+index*.25))/.85):0;
      mesh.position.y=.14-sink*.16;mesh.rotation.z=sink*.22+Math.sin(t*3+index)*.025;
      if(sink>.88&&t>15.6)mesh.visible=false;
    }else if(role==='ambush-left'||role==='ambush-right'){
      const side=role==='ambush-left'?-1:1;mesh.visible=t>=7.25;
      x=side*mix(2.72,.72,block);z=unit.startZ+Math.sin(t*2+index)*.025;
      mesh.position.y=.14+Math.sin(t*2.2+index)*.025;mesh.rotation.z=Math.sin(t*1.8+index)*.035;
    }
    if(role==='decoy')mesh.position.y=.14+Math.sin(t*2.1)*.03;
    mesh.position.x=x;mesh.position.z=z;
  });
  const targets=W.battleFleet.filter(unit=>unit.team==='xiem'&&unit.role==='fleet');
  W.battleShots.forEach(shot=>{if(shot.unit)shot.mesh.visible=t>=shot.startAt&&t<=shot.startAt+shot.duration;});
  targets.forEach((unit,index)=>{
    const hitAt=16.2+index*.25;
    if(t>=hitAt&&!unit.mesh.userData.battleHit){unit.mesh.userData.battleHit=true;walkBattleBurst(unit.mesh.position,hitAt);}
  });
}
function walkBattleUpdateThanh(t){
  if(t>=10.5&&!W.battleSiegeTriggered){
    W.battleSiegeTriggered=true;
    walkBattleBurst(new THREE.Vector3(-1.45,.2,-2.65),10.5);
    walkBattleBurst(new THREE.Vector3(1.35,.2,.35),10.9);
  }
  W.battleArmy.forEach((unit,index)=>{
    const {mesh,team,role,formation,startZ,startX}=unit;
    if(role==='attacker'){
      const ngoc=formation==='ngoc-hoi',approachStart=ngoc?1.2:5.6,approachEnd=ngoc?10.6:11.2;
      const assaultZ=ngoc?-2.75:.42,cityZ=-5.35;
      let z=mix(startZ,assaultZ,ease((t-approachStart)/(approachEnd-approachStart)));
      z=mix(z,cityZ,ease((t-11.5)/4.8));
      const x=startX+(ngoc?.45:.12)*ease((t-approachStart)/4);
      mesh.position.x=x;mesh.position.z=z;mesh.rotation.y=Math.PI+Math.sin(t*2+index)*.025;
      mesh.position.y=walkBattleGroundHeight(x,z,'thanh')+.035+Math.abs(Math.sin(t*7+index*.7))*.018;
    }else{
      const rout=ease((t-11.2)/3.1);
      const z=mix(startZ,-5.9,rout);
      mesh.position.z=z;mesh.rotation.y=Math.PI*rout;
      mesh.position.y=walkBattleGroundHeight(startX,z,'thanh')+.035+Math.abs(Math.sin(t*8+index))*.012;
      if(t>16.8)mesh.visible=false;
    }
  });
}
function walkBattleSoldier(group,x,z,team,heading,shield=false){
  const mats=group.userData.soldierMaterials||(group.userData.soldierMaterials={
    taySon:{cloth:walkMaterial(0x786238,.84,.04),armor:walkMaterial(0x4e6844,.72,.08),helmet:walkMaterial(0xb28a48,.48,.4),skin:walkMaterial(0x9b7150,.82,.02),wood:walkMaterial(0x63452a,.82,.04),shield:walkMaterial(0x987b49,.88,.02)},
    thanh:{cloth:walkMaterial(0x41494c,.86,.04),armor:walkMaterial(0x59636a,.68,.1),helmet:walkMaterial(0x51443a,.74,.12),skin:walkMaterial(0x89684e,.84,.02),wood:walkMaterial(0x57402c,.82,.02),shield:walkMaterial(0x786d58,.88,.02)}
  });
  const material=mats[team],soldier=new THREE.Group();soldier.position.set(x,walkBattleGroundHeight(x,z,'thanh')+.035,z);soldier.rotation.y=heading;
  walkBox(.18,.24,.15,material.armor,0,.29,0,{parent:soldier});
  walkSphere(.085,material.skin,0,.48,.015,{x:1,y:1.05,z:.9},soldier);
  const helmet=new THREE.Mesh(new THREE.SphereGeometry(.09,10,8,0,Math.PI*2,0,Math.PI*.62),material.helmet);helmet.position.set(0,.53,.01);soldier.add(helmet);
  for(const side of [-1,1]){
    const leg=walkCylinder(.035,.045,.19,material.cloth,side*.055,.105,0,{parent:soldier,seg:7});leg.rotation.z=side*.08;
    const arm=walkCylinder(.032,.038,.2,material.cloth,side*.13,.31,.015,{parent:soldier,seg:7});arm.rotation.z=side*.48;
  }
  const spear=walkCylinder(.012,.018,.67,material.wood,-.13,.49,-.015,{parent:soldier,seg:6});spear.rotation.z=-.08;
  const point=new THREE.Mesh(new THREE.ConeGeometry(.035,.11,5),material.helmet);point.position.set(-.16,.85,-.015);point.rotation.z=-.08;soldier.add(point);
  if(shield){
    walkBox(.24,.34,.07,material.shield,.14,.33,.16,{parent:soldier});
    walkBox(.16,.25,.018,mats.taySon.helmet,.14,.33,.2,{parent:soldier});
  }
  group.add(soldier);return soldier;
}
function walkBattleFort(group,x,z,name,width,defendedBy){
  const earth=walkMaterial(0x776648,.96,.01),stone=walkMaterial(0x665c4d,.9,.02),roof=walkMaterial(0x554338,.83,.04);
  const root=new THREE.Group();root.position.set(x,walkBattleGroundHeight(x,z,'thanh')+.025,z);group.add(root);
  walkBox(width,.12,.92,earth,0,.06,0,{parent:root});
  walkBox(width*.42,.42,.14,stone,-width*.29,.29,-.34,{parent:root});
  walkBox(width*.42,.42,.14,stone,width*.29,.29,-.34,{parent:root});
  walkBox(width*.36,.3,.14,roof,0,.23,-.34,{parent:root});
  walkBox(.16,.62,.34,stone,-width*.48,.37,-.38,{parent:root});
  walkBox(.16,.62,.34,stone,width*.48,.37,-.38,{parent:root});
  walkBox(.56,.06,.22,roof,0,.62,-.38,{parent:root});
  walkBox(.34,.38,.1,walkMaterial(0x30271f,.9,.01),0,.2,-.25,{parent:root});
  for(let index=0;index<5;index++)walkBox(.12,.16,.14,stone,-width*.42+index*width*.21,.62,-.37,{parent:root});
  walkBattleLabel(root,name,0,-.95,defendedBy,width*1.08);
}
function walkThanhRelief(group){
  const fort=walkMaterial(0x58483a,.9,.02),brick=walkMaterial(0x625046,.88,.02);
  const ridge=new THREE.Mesh(new THREE.SphereGeometry(1,24,12),walkMaterial(0x827456,.98,.01));ridge.position.set(-2.1,.19,4.8);ridge.scale.set(1.25,.22,.72);group.add(ridge);
  walkBattleFort(group,-1.45,-2.35,'NGỌC HỒI',1.45,'ĐỒN QUÂN THANH');
  walkBattleFort(group,1.35,.75,'ĐỐNG ĐA',1.1,'ĐỒN QUÂN THANH');
  const cityWallY=walkBattleGroundHeight(1.8,-4.95,'thanh');
  walkBox(2.4,.1,.18,brick,1.8,cityWallY+.05,-4.95,{parent:group});
  for(let i=0;i<4;i++)walkBox(.17,.32,.16,fort,.8+i*.55,cityWallY+.26,-4.95,{parent:group});
  walkBattleLabel(group,'CỬA THÀNH THĂNG LONG',1.65,-5.15,'#3c3932',2.1);
  walkBattleLabel(group,'TAM ĐIỆP',-2.05,4.85,'#433c33',1.45);
  walkBattleLabel(group,'HƯỚNG BẮC',-.05,5.3,'#435247',1.25);
  W.battleGroup=group;W.battleArmy=[];W.battleSiegeTriggered=false;
  const addSoldier=(x,z,team,role,heading,shield=false,formation='')=>{
    const mesh=walkBattleSoldier(group,x,z,team,heading,shield);
    W.battleArmy.push({mesh,team,role,formation,startX:x,startZ:z});return mesh;
  };
  for(let row=0;row<5;row++)for(let col=0;col<4;col++){
    const x=-2.55+col*.36,z=2.05+row*.39;
    addSoldier(x,z,'taySon','attacker',Math.PI,true,'ngoc-hoi');
  }
  for(let row=0;row<4;row++)for(let col=0;col<3;col++){
    const x=.8+col*.35,z=2.35+row*.4;
    addSoldier(x,z,'taySon','attacker',Math.PI,false,'dong-da');
  }
  for(let row=0;row<2;row++)for(let col=0;col<5;col++)addSoldier(-2.25+col*.36,-3.08+row*.3,'thanh','defender',0);
  for(let col=0;col<5;col++)addSoldier(.48+col*.34,.05,'thanh','defender',0);
  for(const x of [-2.1,1.45]){
    const z=x<0?-3.55:-.45,cannon=new THREE.Group();cannon.position.set(x,walkBattleGroundHeight(x,z,'thanh')+.04,z);cannon.rotation.y=x<0?0:Math.PI;cannon.scale.setScalar(.2);walkModelCannon(cannon);group.add(cannon);
  }
}
function walkBuildBattle(){
  //const tableWood=walkMaterial(0x493323,.66,.12),tableBrass=walkMaterial(0xb88b48,.3,.58);
  // Tạm để trống khu vực giữa phòng; các TV tư liệu hai bên vẫn được dựng bên dưới.
  // Ba TV mỗi bên, căn đều theo chiều dài tường và xếp theo thời gian trong từng chiến dịch.
  // Muốn đổi bố cục: chỉnh các hằng số TV_* ngay bên dưới.
  const TV_PER_WALL=3;          // số TV trên mỗi bức tường bên
  const TV_SPACING=3.3;         // khoảng cách giữa hai tâm TV (m)
  const TV_FRAME_WIDTH=2.8;     // bề rộng khung TV (m)
  const TV_FRAME_HEIGHT=1.75;   // chiều cao khung TV (m)
  const TV_CENTER_Y=3.3;        // tâm theo chiều cao của tường 6.6 m
  const TV_WALL_X=5.78;         // mặt khung gần sát mặt trong tường ở x = ±5.86
  const TV_WALL_Z_BACK=-20;     // mép tường phía cuối phòng
  const TV_WALL_Z_FRONT=-8;     // mép tường phía cửa vào
  const tvFrame=walkMaterial(0x252a2e,.32,.58);W.tvScreens=[];W.tvVideoElements={};W.tvVideoTextures={};W.tvPreviewsLoaded=false;
  // Vị trí có thể gán trực tiếp cho từng video; video chưa gán vẫn được xếp theo chiến dịch và niên đại.
  const videoYear=video=>{const match=String(video.date||'').match(/\d{3,4}/);return match?Number(match[0]):Infinity;};
  const videos=(S.videos||[]).filter(video=>video.path)
    .map((video,index)=>({video,index}))
    .sort((a,b)=>(videoYear(a.video)-videoYear(b.video))||(a.index-b.index))
    .map(entry=>entry.video);
  const campaignVideos={
    xiem:videos.filter(video=>video.campaign==='xiem').slice(-TV_PER_WALL),
    thanh:videos.filter(video=>video.campaign==='thanh').slice(-TV_PER_WALL)
  };
  // Căn giữa dãy TV trong bức tường: tổng bề rộng dãy = (số TV - 1) × khoảng cách + bề rộng khung.
  const tvRun=TV_SPACING*(TV_PER_WALL-1)+TV_FRAME_WIDTH;
  const tvFirstZ=(TV_WALL_Z_BACK+TV_WALL_Z_FRONT)/2-tvRun/2+TV_FRAME_WIDTH/2;
  const tvZs=Array.from({length:TV_PER_WALL},(_,i)=>tvFirstZ+i*TV_SPACING); // từ cuối phòng tới cửa
  const assignedVideos=new Map(),usedVideos=new Set();
  videos.filter(video=>video.position).forEach(video=>{
    if(!VIDEO_POSITIONS.some(position=>position.id===video.position)){
      console.warn(`Vị trí TV không hợp lệ "${video.position}" ở video ${video.id}.`);
      return;
    }
    if(assignedVideos.has(video.position)){
      console.warn(`Có nhiều video cùng chọn vị trí TV ${video.position}; giữ video ${assignedVideos.get(video.position).id}.`);
      return;
    }
    assignedVideos.set(video.position,video);usedVideos.add(video);
  });
  const tvSlots=VIDEO_POSITIONS.map((position,index)=>{
    const sideIndex=index%TV_PER_WALL;
    const z=tvZs[TV_PER_WALL-1-sideIndex];
    let video=assignedVideos.get(position.id);
    if(!video){
      const fallbackIndex=position.wall==='xiem'?sideIndex:TV_PER_WALL-1-sideIndex;
      const fallback=campaignVideos[position.wall][fallbackIndex];
      if(fallback&&!usedVideos.has(fallback)){video=fallback;usedVideos.add(fallback);}
    }
    return {
      ...position,
      x:position.wall==='xiem'?-TV_WALL_X:TV_WALL_X,
      z,
      yaw:position.wall==='xiem'?Math.PI/2:-Math.PI/2,
      campaign:position.wall,
      video
    };
  });
  tvSlots.forEach((slot,index)=>{
    const video=slot.video||{id:`video-placeholder-${index}`,title:'Video đang cập nhật',path:'',campaign:slot.campaign};
    const {x,z,yaw}=slot;
    const root=new THREE.Group();root.position.set(x,TV_CENTER_Y,z);root.rotation.y=yaw;
    const frame=new THREE.Mesh(new THREE.BoxGeometry(TV_FRAME_WIDTH,TV_FRAME_HEIGHT,.13),tvFrame);root.add(frame);
    const screenMat=new THREE.MeshBasicMaterial({map:walkTVTexture(video),side:THREE.DoubleSide});
    const screen=new THREE.Mesh(new THREE.PlaneGeometry(TV_FRAME_WIDTH-.18,TV_FRAME_HEIGHT-.18),screenMat);screen.position.z=.071;root.add(screen);W.tvScreens.push({videoId:video.id,campaign:slot.campaign,mesh:screen});
    // Bảng tên dưới TV: thu nhỏ theo khoảng cách TV để không chồng lên nhau và không bị khung TV che.
    const signW=Math.min(2.3,TV_SPACING-.2),signH=signW/4,signY=TV_CENTER_Y-TV_FRAME_HEIGHT/2-signH/2-.04;
    walkSign(video.title||video.name||'VIDEO SA HÌNH',video.date||'VIDEO TƯ LIỆU',x,signY,z,yaw,slot.campaign==='xiem'?'#4a1718':'#273c32',{w:signW,h:signH});
    const hit=new THREE.Mesh(new THREE.PlaneGeometry(TV_FRAME_WIDTH,TV_FRAME_HEIGHT),new THREE.MeshBasicMaterial({transparent:true,opacity:.001,side:THREE.DoubleSide,depthWrite:false}));hit.position.copy(root.position);hit.rotation.y=yaw;hit.userData.item={...video,id:`tv-${index}`,type:'video',campaign:video.campaign||slot.campaign,isVideoScreen:true,videoId:video.id};W.scene.add(hit);W.targets.push(hit);W.scene.add(root);
  });
}
function walkTVTexture(videoItem){
  if(W.tvVideoTextures[videoItem.id])return W.tvVideoTextures[videoItem.id];
  if(!videoItem.path){
    const canvas=document.createElement('canvas');canvas.width=512;canvas.height=300;const context=canvas.getContext('2d');
    context.fillStyle='#24282b';context.fillRect(0,0,canvas.width,canvas.height);context.fillStyle='#ead8a8';context.font='bold 30px Georgia';context.textAlign='center';context.fillText('VIDEO ĐANG CẬP NHẬT',256,155);
    const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;W.tvVideoTextures[videoItem.id]=texture;return texture;
  }
  const video=document.createElement('video');
  video.src=new URL(videoItem.path,location.href).href;
  video.muted=true;video.defaultMuted=true;video.volume=0;video.loop=true;video.playsInline=true;video.preload='none';
  video.setAttribute('muted','');video.setAttribute('playsinline','');video.setAttribute('webkit-playsinline','');
  video.style.position='fixed';video.style.width='1px';video.style.height='1px';video.style.opacity='0';video.style.pointerEvents='none';video.style.left='-10px';video.style.top='-10px';
  document.body.appendChild(video);W.tvVideoElements[videoItem.id]=video;
  const tex=new THREE.VideoTexture(video);tex.colorSpace=THREE.SRGBColorSpace;tex.minFilter=THREE.LinearFilter;tex.magFilter=THREE.LinearFilter;
  W.tvVideoTextures[videoItem.id]=tex;
  video.addEventListener('loadeddata',()=>{tex.needsUpdate=true;},{once:true});
  video.addEventListener('error',()=>console.error(`Không tải được video ${videoItem.path} cho phòng chiếu phim.`,video.error),{once:true});
  return tex;
}
function walkPrimeVideoPreviews(){
  if(W.tvPreviewsLoaded)return;
  W.tvPreviewsLoaded=true;
  // Chỉ tải metadata + khung hình đầu của mỗi video (vài trăm KB) thay vì tải trọn
  // bộ thư viện video (~190MB) khi vừa bước vào phòng sa hành.
  Object.values(W.tvVideoElements).forEach(video=>{
    if(video.preload==='auto')return;
    video.preload='metadata';
    const primeFrame=()=>{
      if(video.readyState>=2)return;
      try{video.currentTime=Math.min(.08,video.duration||.08);}catch(e){}
    };
    if(video.readyState>=1)primeFrame();
    else video.addEventListener('loadedmetadata',primeFrame,{once:true});
    video.load();
  });
}
function walkUpdateScreen(t){
  if(!W.screenCanvas||typeof filmFrame!=='function')return;
  try{const svg=filmFrame(Math.max(0,Math.min(5.95,t)));const url=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml;charset=utf-8'}));const im=new Image();im.onload=()=>{const ctx=W.screenCanvas.getContext('2d');ctx.clearRect(0,0,800,450);ctx.drawImage(im,0,0,800,450);W.screenTexture.needsUpdate=true;URL.revokeObjectURL(url)};im.onerror=()=>URL.revokeObjectURL(url);im.src=url;}catch(e){}
}
function walkBuildDocuments(){
  const wood=walkMaterial(0x493323,.66,.12),dark=walkMaterial(0x231913,.62,.2),brass=walkMaterial(0xa98243,.38,.5);
  // Bàn bên trái trưng bày tối đa 3 ảnh tư liệu (loại tulieuanh), bàn bên phải tối đa 6 tập hồ sơ chữ (loại tailieu).
  // Ảnh ở đây độc lập với 8 ảnh treo tường của phòng ảnh, nên có thể sửa riêng trong museum-data.json.
  const allDocumentImages=S.items.filter(isDocumentImage);
  if(allDocumentImages.length>MAX_DOCUMENT_IMAGES)console.warn(`Chỉ trưng bày ${MAX_DOCUMENT_IMAGES} ảnh tư liệu đầu tiên trên bàn tư liệu.`);
  const imageItems=allDocumentImages.slice(0,MAX_DOCUMENT_IMAGES);
  const allDocuments=S.items.filter(it=>it.type==='tailieu');
  if(allDocuments.length>MAX_DOCUMENT_SETS)console.warn(`Chỉ trưng bày ${MAX_DOCUMENT_SETS} tập hồ sơ đầu tiên trên bàn tư liệu.`);
  const documentItems=allDocuments.slice(0,MAX_DOCUMENT_SETS);
  const displays=[
    {items:imageItems,centerX:-3,title:'HÌNH ẢNH TƯ LIỆU',sub:`${imageItems.length} BỘ ẢNH · NHỮNG NGƯỜI THỰC HIỆN CẢI CÁCH`,ink:'#4a1718',columns:1,pageW:1.85,pageD:1.39,colStep:0,rowStep:1.75},
    {items:documentItems,centerX:3,title:'HỒ SƠ TƯ LIỆU',sub:`${documentItems.length} TẬP HỒ SƠ · CẢI CÁCH THỜI LÊ SƠ`,ink:'#273c32',columns:2,pageW:1.12,pageD:.84,colStep:1.32,rowStep:1.55}
  ];
  displays.forEach(({items:group,centerX,title,sub,ink,columns:maxColumns,pageW,pageD,colStep,rowStep})=>{
    // Giữ nguyên kích thước bàn 3 × 5,9 m; 3 ảnh xếp 1 cột căn giữa, 6 hồ sơ xếp 2 cột × 3 hàng.
    walkBox(3,.18,5.9,dark,centerX,.59,14.5,{solid:true});
    walkBox(2.85,.12,5.75,wood,centerX,.74,14.5);
    walkBox(2.95,.055,5.85,brass,centerX,.84,14.5);
    [-1.18,1.18].forEach(dx=>[-2.35,2.35].forEach(dz=>walkBox(.16,.58,.16,dark,centerX+dx,.29,14.5+dz)));
    walkSign(title,sub,centerX,3.8,19.66,Math.PI,ink);
    const columns=Math.min(maxColumns,Math.max(1,group.length)),rows=Math.max(1,Math.ceil(group.length/columns));
    group.forEach((it,index)=>{
      const col=index%columns,row=Math.floor(index/columns);
      const x=centerX+(col-(columns-1)/2)*colStep,z=14.5+(row-(rows-1)/2)*rowStep;
      const root=new THREE.Group();root.position.set(x,.872,z);root.userData.item=it;
      for(let sheet=2;sheet>0;sheet--){
        const backing=new THREE.Mesh(new THREE.PlaneGeometry(pageW,pageD),new THREE.MeshBasicMaterial({color:sheet===2?0xc4b798:0xd5c8aa,side:THREE.DoubleSide}));
        backing.rotation.x=-Math.PI/2;backing.position.set(-sheet*.02,.006+sheet*.005,sheet*.018);root.add(backing);
      }
      const page=new THREE.Mesh(new THREE.PlaneGeometry(pageW,pageD),new THREE.MeshBasicMaterial({map:walkTextureForItem(it),side:THREE.DoubleSide}));
      page.rotation.x=-Math.PI/2;page.position.y=.022;root.add(page);W.scene.add(root);W.targets.push(root);
    });
    walkPointLight(centerX,3.5,14.5,0xffd18a,1.15,6.8);
  });
}
function walkBuildAtmosphere(){
  const trim=walkMaterial(0x8b6938,.55,.35),dark=walkMaterial(0x1d100c,.85,.02);
  // Low plinths and discreet wall-edge lighting help visitors read the space depth.
  [[-14,-6],[14,-6],[-14,6],[14,6],[-6,-14],[6,-14],[-6,14],[6,14]].forEach(([x,z])=>{
    walkBox(.23,.35,.23,trim,x,.18,z);walkSphere(.1,new THREE.MeshStandardMaterial({color:0xffcc73,emissive:0xff8a2b,emissiveIntensity:1.4}),x,.45,z,{x:1,y:1,z:1});
  });
  const dust=new Float32Array(260*3);for(let i=0;i<260;i++){dust[i*3]=(Math.random()-.5)*40;dust[i*3+1]=1+Math.random()*4;dust[i*3+2]=(Math.random()-.5)*40;}
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(dust,3));const mat=new THREE.PointsMaterial({color:0xd9b66a,size:.035,transparent:true,opacity:.4,depthWrite:false});W.scene.add(new THREE.Points(geo,mat));
}

  return {
    buildArchitecture: walkBuildArchitecture,
    buildGallery: walkBuildGallery,
    buildArtifacts: walkBuildArtifacts,
    buildStatueDisplays: walkBuildStatueDisplays,
    buildBattle: walkBuildBattle,
    buildDocuments: walkBuildDocuments,
    buildAtmosphere: walkBuildAtmosphere,
    primeVideoPreviews: walkPrimeVideoPreviews
  };
}
