window.QA=function(){
 const vis=o=>{for(let q=o;q;q=q.parent)if(!q.visible)return false;return true};
 const skip=new Set();[...WL,...UL,...DL,...LB].forEach(m=>skip.add(m));
 const items=[];
 const roots=[g,A5,A4,typeof E12!='undefined'?E12:null,typeof E3!='undefined'?E3:null,typeof O1!='undefined'?O1:null,typeof O3!='undefined'?O3:null].filter(Boolean);
 roots.forEach(r=>r.children.forEach(c=>{if(skip.has(c)||!vis(c)||c.children&&c.children.length&&c.children.every(x=>skip.has(x)))return;if(c===ceil||c===FIG)return;
  c.updateWorldMatrix(true,true);const b=new THREE.Box3().setFromObject(c);if(!isFinite(b.min.x))return;
  const h=b.max.y-b.min.y;if(b.max.y<0.04||(b.max.y>2.8)||b.max.x-b.min.x>14)return;items.push({c,b,n:c.type=='Group'?'grp':'box'})}));
 const P=v=>Math.round((v)*100);const pl=b=>`[${Math.round((b.min.x+CX)/k)},${Math.round((b.min.z+CZ)/k)} ${Math.round((b.max.x-b.min.x)/k)}x${Math.round((b.max.z-b.min.z)/k)} h${b.max.y.toFixed(2)}]`;
 const out=[];const T=0.03;
 const cont=(a,b)=>a.min.x<=b.min.x+T&&a.max.x>=b.max.x-T&&a.min.z<=b.min.z+T&&a.max.z>=b.max.z-T;
 for(let i=0;i<items.length;i++)for(let j=i+1;j<items.length;j++){const a=items[i].b,b=items[j].b;
  const ox=Math.min(a.max.x,b.max.x)-Math.max(a.min.x,b.min.x),oz=Math.min(a.max.z,b.max.z)-Math.max(a.min.z,b.min.z),oy=Math.min(a.max.y,b.max.y)-Math.max(a.min.y,b.min.y);
  if(ox>0.055&&oz>0.055&&oy>0.12&&!cont(a,b)&&!cont(b,a))out.push('OVERLAP '+pl(a)+' x '+pl(b)+` ${P(ox)}x${P(oz)}cm`)}
 // furniture vs walls (leaf meshes)
 const wl=WL.filter(vis).map(m=>{m.updateWorldMatrix(true,false);return new THREE.Box3().setFromObject(m)});
 items.forEach(it=>{it.c.traverse(m=>{if(!m.isMesh||m.userData.nc)return;m.updateWorldMatrix(true,false);const a=new THREE.Box3().setFromObject(m);if(a.max.y-a.min.y<0.1&&a.max.y<0.2)return;
  wl.forEach(w=>{const ox=Math.min(a.max.x,w.max.x)-Math.max(a.min.x,w.min.x),oz=Math.min(a.max.z,w.max.z)-Math.max(a.min.z,w.min.z),oy=Math.min(a.max.y,w.max.y)-Math.max(a.min.y,w.min.y);
   if(ox>0.06&&oz>0.06&&oy>0.1)out.push('INWALL '+pl(a)+' wall '+pl(w)+` ${P(ox)}x${P(oz)}cm`)})})});
 // door swings
 DS.filter(d=>vis(d[8])).forEach(d=>{const [hx,hy,dx,dy,len,ox,oy,f]=d;const a0=Math.atan2(dy,dx);let a1=Math.atan2(oy,ox);let da=a1-a0;while(da>Math.PI)da-=2*Math.PI;while(da<-Math.PI)da+=2*Math.PI;
  const hit=new Set();for(let r=len*0.12;r<=len;r+=len/8)for(let s=0;s<=10;s++){const an=a0+da*s/10,px=hx+r*Math.cos(an),py=hy+r*Math.sin(an),X=px*k-CX,Z=py*k-CZ;
   items.forEach(it=>{const b=it.b;if(b.max.y<0.06||b.min.y>1.9)return;if(X>b.min.x+0.01&&X<b.max.x-0.01&&Z>b.min.z+0.01&&Z<b.max.z-0.01)hit.add(pl(b))})}
  if(hit.size)out.push(`DOORSWING hinge(${hx},${hy}) len${len}: `+[...hit].join(' '))});
 return out;
};1
