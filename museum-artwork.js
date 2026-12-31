const P=(x,y,s=1,lean=0,c='#120b07')=>`<g transform="translate(${x} ${y}) rotate(${lean}) scale(${s})" fill="${c}"><circle cy="-31" r="5"/><path d="M-6.5 -33a6.5 6.5 0 0 1 13 0z"/><path d="M-5 -25h10l3 16h-16z"/><path d="M-5 -9l-3 9h4l4-8 4 8h4l-3-9z"/></g>`;
const PA=(x,y,s=1,c='#120b07')=>P(x,y,s,0,c)+`<path d="M${x-4*s} ${y-24*s} l${-9*s} ${-15*s} M${x+4*s} ${y-24*s} l${9*s} ${-15*s}" stroke="${c}" stroke-width="${3*s}" stroke-linecap="round"/>`;
const hill=(x,y,r)=>`<ellipse cx="${x}" cy="${y}" rx="${r*1.5}" ry="${r}" fill="#a98a5a"/><ellipse cx="${x}" cy="${y}" rx="${r*1.1}" ry="${r*.72}" fill="#bf9f6a"/><ellipse cx="${x}" cy="${y}" rx="${r*.7}" ry="${r*.44}" fill="#d2b57f"/><ellipse cx="${x}" cy="${y}" rx="${r*.3}" ry="${r*.2}" fill="#e4cc99"/>`;
const SV=(vb,inner)=>`<svg viewBox="${vb}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img">${inner}</svg>`;
export const ART={
'keo-phao':()=>{let g='',pts=['176,226'];
  for(let i=0;i<3;i++){const x=92+i*16;g+=P(x,285-.2*x,1.05,-14)}
  for(let i=0;i<8;i++){const x=205+i*22,y=285-.2*x;g+=P(x,y,1.05,-18);pts.push(`${x-2},${y-22}`)}
  return SV('0 0 400 300',`<defs><linearGradient id="kp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9b873"/><stop offset="1" stop-color="#b8643a"/></linearGradient></defs>
  <rect width="400" height="300" fill="url(#kp)"/><circle cx="310" cy="64" r="30" fill="#fff0c4" opacity=".9"/>
  <polygon points="0,170 70,96 130,150 190,84 260,160 330,104 400,150 400,300 0,300" fill="#8a5a3c" opacity=".7"/>
  <polygon points="0,225 90,155 170,215 250,146 340,204 400,176 400,300 0,300" fill="#4a3022"/>
  <polygon points="0,285 400,205 400,300 0,300" fill="#241810"/>
  <polyline points="${pts.join(' ')}" fill="none" stroke="#2a1a10" stroke-width="1.6"/>
  <line x1="148" y1="238" x2="196" y2="217" stroke="#2f2f2f" stroke-width="7" stroke-linecap="round"/>
  <line x1="150" y1="244" x2="118" y2="254" stroke="#2f2f2f" stroke-width="4"/>
  <rect x="150" y="226" width="6" height="22" fill="#2f2f2f"/>
  <circle cx="150" cy="243" r="12" fill="#1b1b1b"/><circle cx="150" cy="243" r="4" fill="#5a5a5a"/>${g}`)},
'tong-cong-kich':()=>{let g='';
  [[60,218],[95,209],[130,199],[170,182],[205,168],[240,152],[275,137]].forEach(([x,y],i)=>{g+=P(x,y,1,12+i)});
  return SV('0 0 400 300',`<defs><linearGradient id="tc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a1f1f"/><stop offset=".6" stop-color="#e0773c"/><stop offset="1" stop-color="#f3c36e"/></linearGradient></defs>
  <rect width="400" height="300" fill="url(#tc)"/>
  <circle cx="90" cy="90" r="46" fill="#4a3a38" opacity=".55"/><circle cx="150" cy="70" r="38" fill="#4a3a38" opacity=".45"/><circle cx="230" cy="48" r="30" fill="#4a3a38" opacity=".4"/>
  <polygon points="0,300 0,230 120,200 240,150 330,110 400,100 400,300" fill="#2e2118"/>
  ${g}<line x1="330" y1="110" x2="330" y2="44" stroke="#1a110b" stroke-width="3"/>
  <path d="M330 46q22-9 46 0v30q-22-9-46 0z" fill="#d12a2a"/><polygon points="353,52 355.6,59 363,59 357,63.5 359.3,70.5 353,66.3 346.7,70.5 349,63.5 343,59 350.4,59" fill="#ffd93b"/>`)},
'sa-ban':()=>SV('0 0 400 300',`<rect width="400" height="300" fill="#2c4a37"/>
  <g stroke="#3d6048" stroke-width="1" opacity=".6"><path d="M0 50H400M0 100H400M0 150H400M0 200H400M0 250H400M50 0V300M100 0V300M150 0V300M200 0V300M250 0V300M300 0V300M350 0V300"/></g>
  <ellipse cx="190" cy="165" rx="160" ry="124" fill="#4d6c41"/><ellipse cx="186" cy="160" rx="116" ry="98" fill="#7d9b5d"/>
  <path d="M245 0C240 60 225 100 212 150S190 240 200 300" fill="none" stroke="#5aa0c8" stroke-width="7" stroke-linecap="round"/>
  <rect x="168" y="128" width="13" height="62" rx="2" fill="#d6d1ba"/>
  <g fill="#8a7a62"><rect x="190" y="150" width="9" height="7"/><rect x="203" y="160" width="9" height="7"/><rect x="187" y="168" width="9" height="7"/><rect x="150" y="150" width="9" height="7"/></g>
  ${hill(112,78,26)}${hill(200,36,22)}${hill(272,81,26)}${hill(290,130,15)}${hill(312,152,15)}${hill(298,178,15)}${hill(324,172,12)}${hill(176,252,26)}
  <g transform="translate(34 40)"><circle r="16" fill="none" stroke="#e6c47a" stroke-width="1.5"/><path d="M0-14L4 4H-4Z" fill="#e6c47a"/><text y="-19" text-anchor="middle" font-size="10" fill="#e6c47a" font-family="Be Vietnam Pro, system-ui, sans-serif">B</text></g>`),
'xe-tho':()=>SV('0 0 300 300',`<g fill="none" stroke="#1b1b1b" stroke-linecap="round">
  <circle cx="82" cy="218" r="44" stroke-width="5"/><circle cx="218" cy="218" r="44" stroke-width="5"/>
  <g stroke-width="1" stroke="#555"><path d="M82 174V262M38 218H126M51 187L113 249M113 187L51 249M218 174V262M174 218H262M187 187L249 249M249 187L187 249"/></g>
  <path d="M82 218L132 160H208L218 218M132 160L152 218H218M152 218H82" stroke-width="6" stroke="#2d2d2d"/>
  <path d="M96 150L88 190" stroke-width="5"/>
  <path d="M96 150L262 84" stroke="#8a5a2c" stroke-width="7"/></g>
  <rect x="178" y="146" width="40" height="9" rx="3" fill="#222"/>
  <rect x="120" y="100" width="108" height="52" rx="14" fill="#c9a96a" stroke="#6b5230" stroke-width="3"/>
  <rect x="150" y="76" width="70" height="42" rx="12" fill="#b99a5c" stroke="#6b5230" stroke-width="3"/>
  <path d="M120 126H228M174 100V152" stroke="#6b5230" stroke-width="3"/>
  <g fill="#4f7a3a"><ellipse cx="136" cy="108" rx="14" ry="5" transform="rotate(-30 136 108)"/><ellipse cx="206" cy="84" rx="14" ry="5" transform="rotate(25 206 84)"/><ellipse cx="190" cy="108" rx="12" ry="4" transform="rotate(-20 190 108)"/></g>`),
'bep-hoang-cam':()=>SV('0 0 300 300',`<rect x="0" y="168" width="300" height="132" fill="#6b4a2f"/><rect x="0" y="160" width="300" height="10" fill="#4f7a3a"/>
  <rect x="119" y="184" width="150" height="14" fill="#1a0f08"/>
  <g stroke="#1a0f08" stroke-width="3"><path d="M150 184V168M180 184V168M210 184V168M240 184V168"/></g>
  <ellipse cx="91" cy="188" rx="30" ry="20" fill="#1a0f08"/>
  <path d="M80 200q4-22 11-30 2 12 12 14-3 10-8 16z" fill="#ff8a2a"/><path d="M86 200q3-12 7-17 1 7 7 9-2 6-5 8z" fill="#ffd45a"/>
  <path d="M60 168L68 118H114L122 168Z" fill="#3c3c3c"/><ellipse cx="91" cy="118" rx="25" ry="6" fill="#555"/><ellipse cx="91" cy="115" rx="14" ry="4" fill="#777"/>
  <g fill="none" stroke="#f1ece0" stroke-width="3" stroke-linecap="round" opacity=".75"><path d="M82 100q-8-12 0-24t0-22"/><path d="M98 98q8-12 0-24t0-20"/></g>
  <g fill="none" stroke="#e9e3d2" stroke-width="2" opacity=".45"><path d="M150 164q-4-10 0-18"/><path d="M180 164q-4-10 0-18"/><path d="M210 164q-4-10 0-18"/><path d="M240 164q-4-10 0-18"/></g>`),
'co-chien-thang':()=>{let g='';[[60,262],[96,268],[140,266],[300,262],[336,268],[368,262]].forEach(([x,y])=>{g+=PA(x,y,1.15,'#120b07')});
  return SV('0 0 400 300',`<defs><linearGradient id="cc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8aa0b4"/><stop offset="1" stop-color="#e4d2b0"/></linearGradient></defs>
  <rect width="400" height="300" fill="url(#cc)"/><polygon points="0,200 80,150 160,190 250,130 330,180 400,150 400,300 0,300" fill="#6f7a6a" opacity=".7"/>
  <rect y="238" width="400" height="62" fill="#2b241c"/>
  <rect x="120" y="170" width="170" height="70" fill="#6a665b"/><rect x="112" y="162" width="186" height="14" fill="#55524a"/>
  <g fill="#8d8268"><rect x="124" y="226" width="30" height="14" rx="6"/><rect x="156" y="226" width="30" height="14" rx="6"/><rect x="188" y="226" width="30" height="14" rx="6"/><rect x="220" y="226" width="30" height="14" rx="6"/><rect x="252" y="226" width="30" height="14" rx="6"/></g>
  <line x1="204" y1="164" x2="204" y2="48" stroke="#1a110b" stroke-width="4"/>
  <path d="M204 50c28-12 50 12 80 0v52c-30 12-52-12-80 0z" fill="#d12a2a"/>
  <polygon points="244,64 248,76 261,76 250.5,83.5 254.5,95.5 244,88 233.5,95.5 237.5,83.5 227,76 240,76" fill="#ffd93b"/>${g}`)},
'dan-cong':()=>{let b='';
  for(let i=0;i<7;i++){const x=40+i*52,y=262-i*5;b+=P(x,y,1.1,0)+`<path d="M${x-22} ${y-33}L${x+22} ${y-26}M${x-22} ${y-33}v13M${x+22} ${y-26}v13" stroke="#120b07" stroke-width="2.4" fill="none"/><ellipse cx="${x-22}" cy="${y-17}" rx="9" ry="6" fill="#120b07"/><ellipse cx="${x+22}" cy="${y-10}" rx="9" ry="6" fill="#120b07"/>`}
  return SV('0 0 400 300',`<defs><linearGradient id="dc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6c7f93"/><stop offset="1" stop-color="#e9c99a"/></linearGradient></defs>
  <rect width="400" height="300" fill="url(#dc)"/><polygon points="0,190 70,120 140,170 220,100 300,160 400,110 400,300 0,300" fill="#586a63" opacity=".75"/>
  <polygon points="0,236 400,200 400,300 0,300" fill="#3a2d22"/>
  <g stroke="#2d3a2c" stroke-width="2.5"><path d="M18 250V120M370 240V90"/></g>
  <g fill="#3f5a3a"><ellipse cx="18" cy="124" rx="20" ry="6" transform="rotate(-25 18 124)"/><ellipse cx="18" cy="140" rx="20" ry="6" transform="rotate(20 18 140)"/><ellipse cx="370" cy="94" rx="20" ry="6" transform="rotate(-25 370 94)"/><ellipse cx="370" cy="110" rx="20" ry="6" transform="rotate(20 370 110)"/></g>${b}`)}
};

/* ---------- Đồ họa phân tích và phim sa hình ---------- */
const SVM=(vb,inner)=>`<svg viewBox="${vb}" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Be Vietnam Pro,system-ui,sans-serif">${inner}</svg>`;
export const ease=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
const seg=(t,a,b)=>ease((t-a)/(b-a));
export const mix=(a,b,p)=>a+(b-a)*p;
const XI={h:'#a3262e',s:'#f0d58a'}, TS={h:'#2257b8',s:'#f4f1e6'};
function boat(x,y,col,o){o=o||{};
  const s=o.s||1,f=o.flip||1,burn=o.burn||0,sink=o.sink||0,fl=o.fl||0;
  const hull=burn>.5?'#3b2a22':col.h,sail=burn>.5?'#5a4a40':col.s;
  let g=`<g transform="translate(${x.toFixed(1)} ${(y+sink*6).toFixed(1)}) scale(${(f*s).toFixed(2)} ${s})" opacity="${(1-.78*sink).toFixed(2)}"><path d="M-13 0H13L9 6H-9Z" fill="${hull}"/><path d="M0 0V-13" stroke="#2b1d12" stroke-width="1.3"/><path d="M.8-12L9-3H.8Z" fill="${sail}"/>`;
  if(burn>0){const h=burn*(9+fl*3);g+=`<path d="M-8 0Q-6 ${-h} -3 ${-h*.4}Q0 ${-h*1.3} 3 ${-h*.5}Q6 ${-h} 8 0Z" fill="#ff7a1a"/><path d="M-4 0Q-2 ${-h*.7} 0 ${-h*.3}Q2 ${-h*.8} 4 0Z" fill="#ffd54a"/>`}
  return g+'</g>';
}
const stx=(x,y,s,size,fill,anchor)=>`<text x="${x}" y="${y}" text-anchor="${anchor||'middle'}" font-size="${size||14}" fill="${fill||'#ffe9a8'}" paint-order="stroke" stroke="#0a0605" stroke-width="3.5" stroke-linejoin="round">${s}</text>`;

export const FILM_N=6;
export const FILM_SCENES=[
 {t:'Bối cảnh và tương quan lực lượng',n:'Quân Xiêm đông gấp khoảng 2,5 lần. Đánh giáp mặt ở nơi rộng thì Tây Sơn khó thắng, nên Nguyễn Huệ chọn cách dùng địa hình để biến số đông của địch thành điểm yếu.'},
 {t:'Nhử địch',n:'Thuyền nhỏ ra khiêu chiến rồi giả thua rút lui. Quân Xiêm chủ quan, ỷ đông nên đuổi theo vào khúc sông đã chọn.'},
 {t:'Mai phục, chặn đầu và khóa đuôi',n:'Thủy binh từ Xoài Mút chặn đầu, từ Rạch Gầm khóa đuôi; quân từ hai bờ và cù lao lao ra chia cắt đội hình địch.'},
 {t:'Pháo bắn và hỏa công',n:'Pháo từ bờ, cù lao và thuyền chiến kết hợp hỏa công. Thuyền địch đi sát nhau trong sông hẹp nên cháy lan và rối loạn.'},
 {t:'Đội hình tan vỡ',n:'Bị chia cắt, các thuyền Xiêm không thể cứu viện nhau; nhiều thuyền bị cháy hoặc đắm.'},
 {t:'Kết quả',n:'Chỉ trong chưa đầy một ngày, phần lớn quân Xiêm bị tiêu diệt, số còn lại chạy theo đường Chân Lạp. Nguyễn Ánh phải chạy sang Xiêm.'}
];
const FILM_BG=(()=>{
  let g='<defs><linearGradient id="fw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b88a3"/><stop offset="1" stop-color="#245a70"/></linearGradient></defs>';
  g+='<rect width="800" height="450" fill="#2f5d34"/><rect y="112" width="800" height="226" fill="url(#fw)"/>';
  for(let i=0;i<46;i++){const x=(i*53)%800,y=18+((i*37)%72);g+=`<circle cx="${x}" cy="${y}" r="${10+(i%4)*2}" fill="${i%2?'#2a5a2c':'#356b33'}"/>`}
  for(let i=0;i<46;i++){const x=(i*61)%800,y=368+((i*29)%70);g+=`<circle cx="${x}" cy="${y}" r="${10+(i%4)*2}" fill="${i%2?'#2a5a2c':'#356b33'}"/>`}
  g+='<rect y="104" width="800" height="10" fill="#4a7a3c"/><rect y="336" width="800" height="10" fill="#4a7a3c"/>';
  [118,330,440,560,690].forEach(x=>{g+=`<rect x="${x}" y="82" width="22" height="34" fill="#2c7089"/>`});
  [370,480,600].forEach(x=>{g+=`<rect x="${x}" y="332" width="22" height="30" fill="#2c7089"/>`});
  g+='<ellipse cx="470" cy="232" rx="98" ry="25" fill="#3f7a3c"/><ellipse cx="470" cy="230" rx="78" ry="17" fill="#4d8c46"/>';
  g+='<g stroke="#7fb6c8" stroke-width="1" opacity=".35" fill="none"><path d="M20 135q20-5 40 0t40 0M600 300q20-5 40 0t40 0M120 316q20-5 40 0t40 0M690 140q20-5 40 0"/></g>';
  g+=stx(129,70,'Rạch Gầm',14)+stx(701,70,'Xoài Mút',14)+stx(470,236,'Cù lao Thới Sơn',12,'#fff')+stx(250,326,'Sông Tiền',13,'#cfe9f2');
  return g;
})();
export function filmFrame(t){
  t=Math.max(0,Math.min(FILM_N,t));
  const sc=Math.min(FILM_N-1,Math.floor(t));
  let o=`<svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" font-family="Be Vietnam Pro,system-ui,sans-serif">`+FILM_BG;
  const x0=t<1?mix(20,70,seg(t,0,1)):t<2?mix(70,250,seg(t,1,2)):t<3?mix(250,296,seg(t,2,3)):296+Math.min(1,t-3)*8;
  for(let k=0;k<24;k++){
    const col=k%8,row=(k/8)|0;
    const x=x0+col*26+Math.sin(t*2.3+k)*1.3,y=150+row*17+Math.cos(t*1.9+k)*1;
    const st=3+.9*((k*7)%24)/24,burn=seg(t,st,st+.35);
    const s0=4+.7*((k*5)%24)/24,sk=t>4?seg(t,s0,s0+.3):0;
    o+=boat(x,y,XI,{s:1,flip:1,burn,sink:sk,fl:Math.sin(t*18+k)});
  }
  const pos=[];
  const dop=seg(t,.95,1.2)*(1-seg(t,2.1,2.4));
  if(dop>.01)for(let i=0;i<4;i++){o+=`<g opacity="${dop.toFixed(2)}">${boat(mix(540+i*22,640+i*22,seg(t,1,2)),160+(i%2)*26,TS,{s:.8})}</g>`}
  if(t>2.05){
    const ap=seg(t,2.1,2.8),sq=seg(t,3,4);
    [330,440,560].forEach(ix=>[-9,9].forEach((d,b)=>{const x=ix+d,y=mix(96,124+b*8+sq*8,ap);o+=boat(x,y,TS,{s:.85});pos.push([x,y+6,0,1])}));
    [450,490,530].forEach(ix=>{const y=mix(240,204,ap);o+=boat(ix,y,TS,{s:.85});pos.push([ix,y-2,0,-1])});
    [370,480,600].forEach(ix=>{const y=mix(352,298,ap);o+=boat(ix+11,y,TS,{s:.85});pos.push([ix+11,y-2,0,-1])});
    for(let i=0;i<5;i++){const x=mix(830,mix(585,545,sq),ap),y=134+i*16;o+=boat(x,y,TS,{s:.9,flip:-1});pos.push([x-10,y-4,-1,0])}
    for(let i=0;i<5;i++){const x=mix(129,mix(235,272,sq),ap),y=mix(100,134+i*16,ap);o+=boat(x,y,TS,{s:.9});pos.push([x+10,y-4,1,0])}
  }
  if(t>3&&t<5.3){const pa=1-seg(t,4.8,5.3);pos.forEach((p,m)=>{const ph=(t*2.2+m*.37)%1;o+=`<circle cx="${(p[0]+p[2]*(6+ph*16)).toFixed(1)}" cy="${(p[1]+p[3]*(6+ph*16)).toFixed(1)}" r="${(2+ph*8).toFixed(1)}" fill="#e8e2d6" opacity="${((1-ph)*.55*pa).toFixed(2)}"/>`})}
  o+=`<rect x="470" y="366" width="322" height="68" rx="10" fill="rgba(10,6,5,.68)"/><rect x="484" y="379" width="14" height="14" fill="${XI.h}"/><text x="508" y="391" font-size="13" fill="#f2e9d4">Quân Xiêm: ≈ 5 vạn quân, ≈ 300 thuyền</text><rect x="484" y="406" width="14" height="14" fill="${TS.h}"/><text x="508" y="418" font-size="13" fill="#f2e9d4">Tây Sơn: ≈ 2 vạn quân</text><text x="792" y="446" font-size="10" text-anchor="end" fill="#cfe9f2">Sơ đồ minh họa, không theo tỉ lệ</text>`;
  o+=`<rect x="170" y="10" width="460" height="30" rx="15" fill="rgba(10,6,5,.68)"/><text x="400" y="30" text-anchor="middle" font-size="15" fill="#f2e9d4">Cảnh ${sc+1}/${FILM_N}: ${FILM_SCENES[sc].t}</text>`;
  if(t<1.4)o+=`<g opacity="${(1-seg(t,1,1.4)).toFixed(2)}">${stx(400,96,'Quân Xiêm đông gấp ≈ 2,5 lần',16)}</g>`;
  const c2=seg(t,2.3,2.7)*(1-seg(t,3.3,3.6));
  if(c2>.01)o+=`<g opacity="${c2.toFixed(2)}">${stx(170,222,'Khóa đuôi (từ Rạch Gầm)',13)}${stx(660,222,'Chặn đầu (từ Xoài Mút)',13)}${stx(440,60,'Mai phục hai bờ và cù lao',13)}</g>`;
  const c3=seg(t,3,3.3)*(1-seg(t,4.1,4.4));
  if(c3>.01)o+=`<g opacity="${c3.toFixed(2)}">${stx(400,60,'Pháo bắn và hỏa công dồn dập',14)}</g>`;
  const rp=seg(t,5.1,5.5);
  if(rp>.01)o+=`<g opacity="${rp.toFixed(2)}"><path d="M440 396H70" stroke="#f4d27a" stroke-width="3" stroke-dasharray="9 7" fill="none"/><path d="M60 396l14-8v16z" fill="#f4d27a"/>${stx(250,384,'Tàn quân chạy bộ qua Chân Lạp',13)}</g>`;
  const bp=seg(t,5.4,5.85);
  if(bp>.01)o+=`<g opacity="${bp.toFixed(2)}"><rect x="130" y="150" width="540" height="124" rx="14" fill="rgba(10,6,5,.86)" stroke="#e6c47a" stroke-width="2"/><text x="400" y="200" text-anchor="middle" font-size="26" font-family="Be Vietnam Pro, system-ui, sans-serif" fill="#f4d27a">Chiến thắng Rạch Gầm – Xoài Mút</text><text x="400" y="232" text-anchor="middle" font-size="14" fill="#f2e9d4">Quân Xiêm bị đánh tan trong chưa đầy một ngày</text><text x="400" y="256" text-anchor="middle" font-size="14" fill="#f2e9d4">Thế mạnh số đông trở thành điểm yếu trong sông hẹp</text></g>`;
  return o+'</svg>';
}
ART['rach-gam-phim']=()=>filmFrame(2.75);

ART['thuy-binh']=()=>{let b='',r='';
  for(let i=0;i<5;i++)b+=boat(70+i*70,208+(i%2)*6,TS,{s:1.5});
  for(let i=0;i<70;i++){const x=(i*37)%420-10,h=40+((i*53)%60);r+=`<path d="M${x} 305Q${x+((i%3)-1)*10} ${305-h/2} ${x+((i%5)-2)*6} ${305-h}" stroke="${i%2?'#27472a':'#355d34'}" stroke-width="2.2" fill="none"/>`}
  return SV('0 0 400 300',`<defs><linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6c9a0"/><stop offset=".55" stop-color="#f3e2c0"/><stop offset=".56" stop-color="#6fa0aa"/><stop offset="1" stop-color="#2f5f6c"/></linearGradient></defs><rect width="400" height="300" fill="url(#tb)"/><circle cx="300" cy="120" r="34" fill="#fff4cf"/><polygon points="0,166 60,140 120,160 190,132 260,158 330,138 400,160 400,168 0,168" fill="#587a52" opacity=".85"/><rect y="150" width="400" height="30" fill="#fff" opacity=".18"/>${b}<rect y="228" width="400" height="14" fill="#fff" opacity=".12"/>${r}`)};
ART['hoa-cong']=()=>{let b='',st='';
  [[60,206,1.5],[130,222,1.7],[215,204,1.4],[295,226,1.8],[350,208,1.4]].forEach(([x,y,s],i)=>{b+=boat(x,y,XI,{s,burn:1,fl:Math.sin(i*2)})+`<ellipse cx="${x}" cy="${y+18}" rx="${(22*s*.7).toFixed(1)}" ry="4" fill="#ff8a1f" opacity=".35"/>`});
  [[110,262],[250,270]].forEach(([x,y])=>{b+=boat(x,y,{h:'#0e1a2b',s:'#1d2c44'},{s:1.3})});
  for(let i=0;i<40;i++)st+=`<circle cx="${(i*97)%400}" cy="${(i*41)%110}" r="${(.6+(i%3)*.4).toFixed(1)}" fill="#fff" opacity=".7"/>`;
  return SV('0 0 400 300',`<defs><linearGradient id="hc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070d1c"/><stop offset=".5" stop-color="#3a1c1a"/><stop offset=".56" stop-color="#2a1210"/><stop offset="1" stop-color="#0b1420"/></linearGradient></defs><rect width="400" height="300" fill="url(#hc)"/>${st}<ellipse cx="200" cy="168" rx="260" ry="46" fill="#ff7a1a" opacity=".28"/>${b}`)};
ART['co-tay-son']=()=>SV('0 0 300 300',`<rect width="300" height="300" fill="#e1bb43"/><path d="M12 12h276v276H12z" fill="#fff2c6"/><path d="M26 26h248v248H26z" fill="#d71920" stroke="#f4cf57" stroke-width="8"/><circle cx="150" cy="150" r="45" fill="#f6cf4a"/><path d="M35 18v-8m34 8v-8m34 8v-8m34 8v-8m34 8v-8m34 8v-8m34 8v-8m34 8v-8M35 282v8m34-8v8m34-8v8m34-8v8m34-8v8m34-8v8m34-8v8m34-8v8" stroke="#fff2c6" stroke-width="7" stroke-linecap="round"/>`);
ART['dai-bac']=()=>SV('0 0 300 300',`<rect x="40" y="196" width="190" height="26" rx="6" fill="#6b4a2a"/><rect x="40" y="196" width="190" height="7" fill="#85603a"/><circle cx="76" cy="236" r="16" fill="#3b2a1a"/><circle cx="76" cy="236" r="6" fill="#8a6a40"/><circle cx="196" cy="236" r="16" fill="#3b2a1a"/><circle cx="196" cy="236" r="6" fill="#8a6a40"/>
<g transform="rotate(-9 140 176)"><rect x="52" y="152" width="190" height="42" rx="18" fill="#7a5c2e"/><rect x="52" y="152" width="190" height="12" rx="6" fill="#9b7a42" opacity=".7"/><rect x="214" y="146" width="30" height="54" rx="8" fill="#6a4e26"/><rect x="108" y="146" width="10" height="54" fill="#5a4220"/><rect x="156" y="146" width="10" height="54" fill="#5a4220"/><circle cx="68" cy="173" r="9" fill="#2a1d10"/><rect x="82" y="146" width="8" height="8" fill="#2a1d10"/></g>
<g fill="#2b2b2b"><circle cx="252" cy="262" r="10"/><circle cx="272" cy="262" r="10"/><circle cx="262" cy="246" r="10"/></g><path d="M40 205Q16 220 28 250" stroke="#b79a62" stroke-width="3" fill="none"/>`);
ART['sa-ban-rg']=()=>{let tr='';
  for(let i=0;i<40;i++){const x=(i*47)%400,y=(i%2)?6+((i*23)%46):250+((i*17)%44);tr+=`<circle cx="${x}" cy="${y}" r="${6+(i%3)*2}" fill="${i%2?'#2a5a2c':'#356b33'}"/>`}
  return SV('0 0 400 300',`<rect width="400" height="300" fill="#2f5d34"/><rect y="62" width="400" height="176" fill="#2e7a94"/>${tr}
  <rect x="49" y="34" width="22" height="30" fill="#2c7089"/><rect x="330" y="34" width="22" height="30" fill="#2c7089"/>
  <rect x="150" y="236" width="14" height="22" fill="#2c7089"/><rect x="230" y="236" width="14" height="22" fill="#2c7089"/><rect x="300" y="236" width="14" height="22" fill="#2c7089"/>
  <ellipse cx="200" cy="150" rx="54" ry="17" fill="#3f7a3c"/><ellipse cx="200" cy="148" rx="40" ry="11" fill="#4d8c46"/>
  <g fill="#c9b78a"><rect x="336" y="254" width="10" height="8"/><rect x="350" y="258" width="10" height="8"/><rect x="342" y="268" width="10" height="8"/><rect x="358" y="270" width="10" height="8"/></g>
  ${boat(34,112,XI,{s:.62,flip:-1})}${boat(62,105,XI,{s:.62,flip:-1})}${boat(90,111,XI,{s:.62,flip:-1})}
  <text x="66" y="92" text-anchor="middle" font-size="9" fill="#fff" font-family="Be Vietnam Pro, system-ui, sans-serif">Đoàn thuyền quân Xiêm</text>
  <text x="60" y="26" text-anchor="middle" font-size="10" fill="#fff" font-family="Be Vietnam Pro, system-ui, sans-serif">Rạch Gầm</text><text x="341" y="26" text-anchor="middle" font-size="10" fill="#fff" font-family="Be Vietnam Pro, system-ui, sans-serif">Xoài Mút</text>
  <text x="200" y="176" text-anchor="middle" font-size="9" fill="#fff" font-family="Be Vietnam Pro, system-ui, sans-serif">Cù lao Thới Sơn</text><text x="352" y="288" text-anchor="middle" font-size="9" fill="#fff" font-family="Be Vietnam Pro, system-ui, sans-serif">Mỹ Tho</text>
  <text x="200" y="226" text-anchor="middle" font-size="9" fill="#cfe9f2" font-family="Be Vietnam Pro, system-ui, sans-serif">Sông Tiền</text>`)};
ART['tuong-quan']=()=>{
  const pers=(x,y,c)=>`<g transform="translate(${x} ${y})" fill="${c}"><circle cy="-24" r="8"/><path d="M-11 -13H11L14 14H-14Z"/></g>`;
  let xi='',tsr='',bo='';
  for(let i=0;i<10;i++)xi+=pers(222+i*36,190,'#e4606a');
  for(let i=0;i<4;i++)tsr+=pers(222+i*36,268,'#6f9bff');
  for(let i=0;i<10;i++)bo+=boat(226+i*36,394,XI,{s:1.1});
  return SVM('0 0 800 600',`<rect width="800" height="600" fill="#0f2a2c"/>
  <text x="400" y="42" text-anchor="middle" font-size="23" fill="#f2e9d4" font-family="Playfair Display,Georgia,serif">Tương quan lực lượng trước trận Rạch Gầm – Xoài Mút (1785)</text>
  <text x="400" y="66" text-anchor="middle" font-size="12" fill="#9fc7c4">Mỗi hình người ≈ 5.000 quân. Số liệu làm tròn theo sách giáo khoa Lịch sử 8; các tài liệu khác có thể ghi khác.</text>
  <text x="30" y="118" font-size="15" fill="#e6c47a">Quân số</text><line x1="30" y1="126" x2="770" y2="126" stroke="#2f5d5a"/>
  <text x="30" y="188" font-size="17" font-weight="700" fill="#ff8c94">Quân Xiêm</text>${xi}<text x="610" y="196" font-size="30" font-weight="700" fill="#ff8c94">≈ 50.000</text>
  <text x="30" y="266" font-size="17" font-weight="700" fill="#8ab4ff">Tây Sơn</text>${tsr}<text x="610" y="274" font-size="30" font-weight="700" fill="#8ab4ff">≈ 20.000</text>
  <rect x="270" y="288" width="260" height="34" rx="17" fill="#e6c47a"/><text x="400" y="310" text-anchor="middle" font-size="15" font-weight="700" fill="#2a1a08">Xiêm đông gấp ≈ 2,5 lần</text>
  <text x="30" y="352" font-size="15" fill="#e6c47a">Thuyền chiến</text><line x1="30" y1="360" x2="770" y2="360" stroke="#2f5d5a"/>
  <text x="30" y="398" font-size="17" font-weight="700" fill="#ff8c94">Quân Xiêm</text>${bo}<text x="610" y="400" font-size="22" font-weight="700" fill="#ff8c94">≈ 300 thuyền</text>
  <text x="30" y="432" font-size="14" fill="#8ab4ff">Tây Sơn: các nguồn ghi số thuyền khác nhau, chưa thống nhất</text>
  <rect x="30" y="450" width="360" height="110" rx="10" fill="rgba(163,38,46,.18)" stroke="#a3262e" stroke-width="2"/>
  <text x="46" y="476" font-size="15" font-weight="700" fill="#ff8c94">Quân Xiêm: đông nhưng bất lợi</text>
  <text x="46" y="502" font-size="13" fill="#f2e9d4">• Xa lạ với địa hình sông nước</text><text x="46" y="524" font-size="13" fill="#f2e9d4">• Chủ quan, ỷ vào quân đông</text><text x="46" y="546" font-size="13" fill="#f2e9d4">• Đội hình đông đặc trong sông hẹp</text>
  <rect x="410" y="450" width="360" height="110" rx="10" fill="rgba(34,87,184,.2)" stroke="#2257b8" stroke-width="2"/>
  <text x="426" y="476" font-size="15" font-weight="700" fill="#8ab4ff">Tây Sơn: ít hơn nhưng chủ động</text>
  <text x="426" y="502" font-size="13" fill="#f2e9d4">• Chọn trận địa có cù lao, kênh rạch</text><text x="426" y="524" font-size="13" fill="#f2e9d4">• Pháo binh mạnh trên thuyền và trên bờ</text><text x="426" y="546" font-size="13" fill="#f2e9d4">• Được nhân dân giúp chuẩn bị trận địa</text>
  <text x="400" y="586" text-anchor="middle" font-size="11" fill="#7fa9a6">Nguồn: SGK Lịch sử 8; báo Giáo dục Việt Nam; báo Đại biểu Nhân dân (số liệu làm tròn)</text>`)};
ART['chien-luoc']=()=>{
  const card=(x,y,n,t,l1,l2)=>`<rect x="${x}" y="${y}" width="360" height="132" rx="12" fill="#143a3d" stroke="#4fa3a0" stroke-width="2"/><circle cx="${x+30}" cy="${y+32}" r="16" fill="#e6c47a"/><text x="${x+30}" y="${y+38}" text-anchor="middle" font-size="17" font-weight="700" fill="#2a1a08">${n}</text><text x="${x+58}" y="${y+38}" font-size="17" font-weight="700" fill="#f2e9d4">${t}</text><text x="${x+20}" y="${y+80}" font-size="13" fill="#cfe3e1">${l1}</text><text x="${x+20}" y="${y+102}" font-size="13" fill="#cfe3e1">${l2}</text>`;
  const arr=(x,y)=>`<path d="M${x} ${y}h30m-9-8l9 8l-9 8" stroke="#e6c47a" stroke-width="3" fill="none"/>`;
  return SVM('0 0 800 600',`<rect width="800" height="600" fill="#0f2a2c"/>
  <text x="400" y="44" text-anchor="middle" font-size="25" fill="#f2e9d4" font-family="Playfair Display,Georgia,serif">Từ thế yếu đến thế thắng</text>
  <rect x="30" y="68" width="740" height="52" rx="12" fill="rgba(163,38,46,.22)" stroke="#a3262e" stroke-width="2"/>
  <text x="400" y="101" text-anchor="middle" font-size="17" fill="#ffb3b9">Thế yếu: ≈ 2 vạn quân phải đối đầu ≈ 5 vạn quân Xiêm</text>
  ${card(30,146,1,'Chọn trận địa','Khúc sông Tiền dài ≈ 7 km, giữa có cù lao','Thới Sơn, hai bờ nhiều kênh rạch, cây rậm')}
  ${card(410,146,2,'Nhử địch','Thuyền nhỏ ra khiêu chiến rồi giả thua,','dẫn quân Xiêm vào khúc sông đã bố trí')}
  ${card(30,296,3,'Chặn đầu, khóa đuôi','Thủy binh từ Xoài Mút và Rạch Gầm lao ra,','quân hai bờ và cù lao chia cắt đội hình')}
  ${card(410,296,4,'Hỏa lực và hỏa công','Pháo từ bờ, cù lao, thuyền chiến; đốt cháy','thuyền địch, đánh nhanh dứt điểm')}
  ${arr(374,212)}${arr(374,362)}
  <rect x="30" y="450" width="740" height="92" rx="14" fill="rgba(34,87,184,.22)" stroke="#2257b8" stroke-width="2"/>
  <text x="400" y="488" text-anchor="middle" font-size="19" font-weight="700" fill="#a9c6ff">Thế thắng</text>
  <text x="400" y="518" text-anchor="middle" font-size="15" fill="#f2e9d4">Số đông của địch trở thành gánh nặng trong khúc sông hẹp</text>
  <text x="400" y="578" text-anchor="middle" font-size="11" fill="#7fa9a6">Tổng hợp theo sách giáo khoa Lịch sử 8 và các bài nghiên cứu về trận Rạch Gầm – Xoài Mút</text>`)};

