// Generates src/components/home/odaaTree.ts content: a seeded, deterministic line-art Odaa-style tree.
// Usage: node scripts/generate-odaa-tree.cjs  (writes tree5.json; the paths were pasted into odaaTree.ts)

function rng(seed){ return ()=>{ seed|=0; seed=seed+0x6D2B79F5|0; let t=Math.imul(seed^seed>>>15,1|seed); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
const R=rng(11), f=(n)=>n.toFixed(1);
const CX=600, TIP_Y=316, BASE_Y=498, FORK_Y=410, RX=182, RY=92;
const scallops=(pts,bulge)=>{ let d=''; for(let i=0;i<pts.length-1;i++){ const [x1,y1]=pts[i],[x2,y2]=pts[i+1]; const ch=Math.hypot(x2-x1,y2-y1); const r=ch*bulge*(0.96+R()*0.1); d+=` A${f(r)} ${f(r)} 0 0 1 ${f(x2)} ${f(y2)}`; } return d; };
const arc=(cx,cy,rx,ry,n,a0,a1)=>Array.from({length:n+1},(_,i)=>{const t=a0+(a1-a0)*i/n; return [cx+rx*Math.cos(t), cy-ry*Math.sin(t)];});

// outer canopy: scalloped top, then a calm underside that lifts toward the centre (flat umbrella)
const top=arc(CX,TIP_Y,RX,RY,13,Math.PI*0.99,Math.PI*0.01);
const U=[[CX+RX*0.99,TIP_Y],[CX+RX*0.62,TIP_Y-22],[CX-RX*0.62,TIP_Y-22],[CX-RX*0.99,TIP_Y]];
const bez=(t)=>{const u=1-t; return [u**3*U[0][0]+3*u*u*t*U[1][0]+3*u*t*t*U[2][0]+t**3*U[3][0], u**3*U[0][1]+3*u*u*t*U[1][1]+3*u*t*t*U[2][1]+t**3*U[3][1]];};
const underY=(x)=>{ let best=1e9,y=TIP_Y; for(let i=0;i<=240;i++){ const [bx,by]=bez(i/240); const d=Math.abs(bx-x); if(d<best){best=d;y=by;} } return y; };
const outer='M'+f(top[0][0])+' '+f(top[0][1])+scallops(top,0.60)+` C ${f(U[1][0])} ${f(U[1][1])}, ${f(U[2][0])} ${f(U[2][1])}, ${f(U[3][0])} ${f(U[3][1])}`;
// two short tier highlights (not full rings): they read as leaf masses catching light
const tier1=arc(CX+6,TIP_Y+6,128,58,8,Math.PI*0.86,Math.PI*0.2);
const tier2=arc(CX-14,TIP_Y+18,92,36,6,Math.PI*0.8,Math.PI*0.28);
const tiers=['M'+f(tier1[0][0])+' '+f(tier1[0][1])+scallops(tier1,0.62),'M'+f(tier2[0][0])+' '+f(tier2[0][1])+scallops(tier2,0.64)];
// leaf ticks
const leaves=[]; for(let i=0;i<30;i++){ const a=Math.PI*(0.06+0.88*R()), rr=0.3+0.66*Math.sqrt(R()); const x=CX+Math.cos(a)*RX*rr*0.9, y=TIP_Y-Math.sin(a)*RY*rr*0.8+4; const len=6+R()*8, ang=(R()-0.5)*1.1; const dx=Math.cos(ang)*len, dy=Math.sin(ang)*len*0.5; leaves.push(`M${f(x-dx)} ${f(y-dy)} q${f(dx)} ${f(-len*0.42)} ${f(dx*2)} ${f(dy*2)}`); }

// trunk: a gently S-shaped, tapering pair of lines, small root flare
const trunk=[`M574 ${BASE_Y} C 588 472, 594 444, 588 ${FORK_Y}`,`M626 ${BASE_Y} C 612 472, 606 444, 612 ${FORK_Y}`];
const roots=[`M574 ${BASE_Y} C 564 500, 550 503, 534 506`,`M626 ${BASE_Y} C 636 501, 652 504, 670 507`,`M584 ${BASE_Y-5} C 576 506, 570 510, 562 514`,`M616 ${BASE_Y-5} C 624 507, 632 511, 642 515`];
const bark=['M597 490 C 599 468, 596 448, 598 428','M604 486 C 603 466, 606 446, 604 430'];

// limbs: arch steeply up from the fork, then bend outward under the canopy; twigs branch off
const w1=[],w2=[],w3=[]; const reach=[-168,-106,-46,0,46,106,168];
reach.forEach((dx)=>{ const tx=CX+dx, ty=underY(CX+dx)+0.5;
  const sx=CX+Math.sign(dx)*(Math.abs(dx)>0?9:0), sy=FORK_Y;
  const c1x=sx+dx*0.10, c1y=sy-62-R()*10, c2x=tx-dx*0.16, c2y=ty+46+R()*8;
  const d=`M${f(sx)} ${f(sy)} C ${f(c1x)} ${f(c1y)}, ${f(c2x)} ${f(c2y)}, ${f(tx)} ${f(ty)}`;
  (Math.abs(dx)>100?w1:Math.abs(dx)>0?w1:w2).push(d);
  (Math.abs(dx)>100?[0.6]:[]).forEach((t,k)=>{ const u=1-t; const bx=u**3*sx+3*u*u*t*c1x+3*u*t*t*c2x+t**3*tx, by=u**3*sy+3*u*u*t*c1y+3*u*t*t*c2y+t**3*ty; const s=(dx>=0?1:-1)*(k?-1:1); const ex=bx+s*(16+R()*8), ey=by-26-R()*8; w3.push(`M${f(bx)} ${f(by)} q ${f(s*2)} ${f(-14)} ${f(ex-bx)} ${f(ey-by)}`); });
});
const out={outer,tiers,leaves,trunk,roots,bark,w1,w2,w3};
require('fs').writeFileSync('tree5.json',JSON.stringify(out));
const g=(c,sw)=>`<g fill="none" stroke="${c}" stroke-linecap="round" stroke-linejoin="round">
 <g stroke-width="${sw*1.6}"><path d="${trunk.join(' ')}"/></g><g stroke-width="${sw*1.1}"><path d="${roots.join(' ')}"/></g><g stroke-width="${sw*.8}" opacity=".6"><path d="${bark.join(' ')}"/></g>
 <g stroke-width="${sw*1.3}"><path d="${w1.join(' ')}"/></g><g stroke-width="${sw*1.1}"><path d="${w2.join(' ')}"/></g><g stroke-width="${sw*.75}" opacity=".85"><path d="${w3.join(' ')}"/></g>
 <g stroke-width="${sw*1.35}"><path d="${outer}"/></g><g stroke-width="${sw}" opacity=".7"><path d="${tiers.join(' ')}"/></g><g stroke-width="${sw*.8}" opacity=".6"><path d="${leaves.join(' ')}"/></g></g>`;
require('fs').writeFileSync('preview5.html',`<body style="margin:0;background:#1F3526"><svg viewBox="360 200 480 340" width="780" style="display:block">${g('#F1D9A5',1.5)}</svg><svg viewBox="360 200 480 340" width="360" style="position:absolute;left:800px;top:0;opacity:.9">${g('#F5F2EB',1.2)}</svg></body>`);
