/* Anatomía reproductiva: cortes y ampliaciones didácticas originales. */
'use strict';
(()=>{
const P=SubcellularRenderer.prototype,old=P.make;
P.make=function(kind){const map={ovary:'ovaryDetail',follicle:'follicleDetail',ovulation:'ovulationDetail',tubal:'tubalDetail',germMitosis:'germMitosisDetail'};return map[kind]?this[map[kind]]():old.call(this,kind);};
P.ovaryDetail=function(){
 this.part(0,g=>{let m=this.mesh(new THREE.SphereGeometry(1,48,28,Math.PI,Math.PI),0xd5a3af,.5,g);m.scale.set(2.5,1.6,1);let q=this.ring(0,0,0,1,.03,0xe5c9ba,g);q.scale.set(2.5,1.6,1);},[2,1,0]);
 this.part(1,g=>{let m=this.mesh(new THREE.SphereGeometry(1,44,28,Math.PI,Math.PI),0xbb9fba,.19,g);m.scale.set(2.3,1.45,.9);},[-1.8,.7,0]);
 this.part(2,g=>{let q=this.ball(0,0,-.3,.7,0xbb8d91,.3,g);q.scale.x=1.7;for(let j=0;j<3;j++)this.tube([[-2.2,-.4+j*.18,-.3],[-.7,-.2+j*.2,-.3],[.6,.4+j*.2,-.4]],.025,j%2?0x789cb6:0xc7777b,g);},[-.8,-.2,-.3]);
 this.part(3,g=>{for(let j=0;j<12;j++){let a=1+j*.24;this.ball(Math.cos(a)*1.9,Math.sin(a)*1.15,.05,.09,0xd4c7d5,1,g);this.ball(Math.cos(a)*1.9,Math.sin(a)*1.15,.12,.035,0x9a7fae,1,g);}},[-1.5,.9,.05]);
 this.part(4,g=>{for(let a of [[-.8,-.7,.25],[.25,.7,.4],[1.35,.25,.72]]){this.ball(a[0],a[1],0,a[2],0xb1c8ce,.5,g);this.ball(a[0]+a[2]*.45,a[1]-.08,.08,a[2]*.22,0xe1c8bb,1,g);let q=this.ring(a[0],a[1],.05,a[2],.04,0xc3a0b7,g);}},[1.4,.4,.1]);
 this.part(5,g=>{for(let j=0;j<9;j++){let a=j/9*Math.PI*2;this.ball(-.7+Math.cos(a)*.35,-.05+Math.sin(a)*.35,.1,.14,0xd2b66f,1,g);}this.ball(.65,-.85,.12,.16,0xdbd4ce,1,g);},[-.7,0,.2]);};
P.follicleDetail=function(){
 this.part(0,g=>{this.ball(-.68,-.1,.25,.48,0xd6baaf,1,g);this.ball(-.68,-.1,.53,.19,0x9f88af,1,g);},[-.68,-.1,.6]);
 this.part(1,g=>this.ring(-.68,-.1,.3,.56,.045,0xd0c4e0,g),[-1.22,-.1,.3]);
 this.part(2,g=>{for(let j=0;j<24;j++){let a=j/24*Math.PI*2;this.ball(-.68+Math.cos(a)*.67,-.1+Math.sin(a)*.67,.25,.075,0xb293b2,1,g);}for(let j=0;j<12;j++)this.ball(-1.65+j*.07,-.4+(j%3)*.12,.17,.1,0xb293b2,1,g);},[-1.5,-.3,.25]);
 this.part(3,g=>{for(let k=0;k<2;k++)for(let j=0;j<52;j++){let a=j/52*Math.PI*2;this.ball(Math.cos(a)*(1.65+k*.12),Math.sin(a)*(1.65+k*.12),-.05,.075,0xb393af,1,g);}},[1.65,.4,0]);
 this.part(4,g=>this.mesh(new THREE.SphereGeometry(1.6,44,24,Math.PI,Math.PI),0x7faeba,.2,g),[.8,.5,-.3]);
 this.part(5,g=>{this.ring(0,0,0,1.91,.025,0xead7ba,g);this.ring(0,0,-.05,2.02,.075,0xbe8f82,g);for(let j=0;j<10;j++){let a=j/10*Math.PI*2;this.ball(Math.cos(a)*2.02,Math.sin(a)*2.02,.05,.03,0xca797e,1,g);}},[1.8,1,.05]);
 this.part(6,g=>this.ring(0,0,-.03,2.17,.08,0xc4bca4,g),[2.1,-.4,0]);
 this.part(7,g=>{for(let j=0;j<5;j++){let x=-1.7+j*.8,rad=.1+j*.035;this.ring(x,-2.65,0,rad+.05,.015,0xc5b6ce,g);this.ball(x,-2.65,0,rad,0xd5baaf,.7,g);}this.line([-1.7,-3,0],[1.7,-3,0],.012,0xa8c6b9,g);},[0,-2.65,0]);};
P.ovulationDetail=function(){
 this.part(0,g=>{this.mesh(new THREE.SphereGeometry(1.5,48,28,Math.PI,Math.PI),0xc59aad,.4,g);this.ring(0,0,0,1.5,.05,0xd0a6b6,g);this.tube([[-2,-.7,0],[-1.1,1.2,0],[0,1.55,0],[1,1.2,0]],.04,0xd9c0af,g);},[-1.2,.7,0]);
 this.part(1,g=>{let o=this.ball(0,.35,.2,.30,0xe0bfae,1,g);for(let j=0;j<2;j++){let c=this.chromosome(g,-.09+j*.18,.35,.43,.07,j?0xdab184:0x91b8cf,true);c.rotation.z=Math.PI/2;}this.ball(.38,.42,.25,.065,0xd3c3e2,1,g);},[.38,.42,.25]);
 this.part(2,g=>{this.tube([[.85,1.18,.1],[1.17,1.08,.1],[1.43,.85,.1]],.055,0xf0d4a4,g);this.tube([[.75,1.45,0],[1.1,1.37,0],[1.4,1.13,0]],.035,0xebc5a4,g);},[1.15,1.25,.1]);
 this.part(3,g=>{let c=new THREE.Group();g.add(c);this.ball(1.8,1.4,.2,.23,0xe4b9ab,1,c);this.ring(1.8,1.4,.2,.3,.025,0xd2c4e4,c);this.ball(2.06,1.44,.22,.05,0xd6c7e6,1,c);for(let j=0;j<16;j++){let a=j/16*Math.PI*2;this.ball(1.8+Math.cos(a)*.39,1.4+Math.sin(a)*.39,.2,.06,0xb2c9bb,1,c);}this.anim.push(t=>{c.position.x=t*.30;c.position.y=t*.12;});},[2,1.6,.2]);
 this.part(4,g=>{for(let j=0;j<6;j++)this.tube([[3.1,.4+j*.11,0],[2.6,.8+j*.16,0],[2.5,1.1+j*.14,0]],.035,0xc69a9d,g);},[2.6,1.15,0]);
 this.part(5,g=>{for(let j=0;j<10;j++){let a=j/10*Math.PI*2;this.ball(Math.cos(a)*.82,Math.sin(a)*.82,-.25,.18,0xd3b873,.9,g);}},[-.8,-.3,0]);};
P.tubalDetail=function(){
 const seg=(g,points,r,col)=>this.tube(points,r,col,g);
 this.part(0,g=>{let m=this.ball(-2.4,-.65,0,.72,0xc69aa9,.8,g);m.scale.x=1.4;},[-2.4,-.5,.5]);
 this.part(1,g=>{for(let j=0;j<8;j++)seg(g,[[-1.55,.48,0],[-2.25+(j%3)*.2,.1+(j/8)*.6,Math.sin(j)*.18],[-2.7+(j%3)*.2,-.05+(j/8)*.5,Math.sin(j)*.22]],.035,0xd3a6a6);},[-2.3,.3,0]);
 this.part(2,g=>{this.ring(-1.56,.52,.04,.25,.035,0xe3b9ab,g);seg(g,[[-1.55,.52,0],[-1.05,.72,0],[-.7,.77,0]],.24,0xcba1a8);},[-1.5,.55,.2]);
 this.part(3,g=>seg(g,[[-.7,.77,0],[.0,1,0],[.75,.92,0],[1.15,.58,0]],.20,0xcea1ad),[.2,1,.2]);
 this.part(4,g=>{seg(g,[[1.15,.58,0],[1.55,.2,0],[1.75,-.05,0]],.11,0xc99ba6);let u=this.ball(2.18,-.55,-.1,.65,0xc594a4,.35,g);u.scale.set(.8,1.4,.5);seg(g,[[1.75,-.05,0],[2,-.28,0],[2.18,-.45,0]],.08,0xe4c0b9);},[1.8,-.1,.15]);
 this.part(5,g=>{for(let j=0;j<12;j++){let x=-.9+j*.14;this.ball(x,-1.55,0,.065,0x9cbdc1,1,g);let hair=seg(g,[[x,-1.5,0],[x+.015,-1.3,0],[x+.10,-1.19,0]],.012,0xd4d5b2);this.anim.push(t=>hair.rotation.z=Math.sin(t*6.28)*.035);}this.line([-.95,-1.7,0],[.8,-1.7,0],.04,0xc798a7,g);},[0,-1.3,0]);
 this.part(6,g=>{let o=this.ball(-2.3,0,.4,.13,0xe5c9ac,1,g);let path=new THREE.CatmullRomCurve3([new THREE.Vector3(-2.3,0,.4),new THREE.Vector3(-1.55,.52,.3),new THREE.Vector3(-.7,.77,.3),new THREE.Vector3(.4,.97,.3),new THREE.Vector3(1.15,.58,.25),new THREE.Vector3(2.18,-.45,.2)]);this.anim.push(t=>o.position.copy(path.getPoint(Math.max(0,Math.min(1,t)))));},[.4,.97,.4]);};
P.germMitosisDetail=function(){
 this.part(0,g=>{this.ball(-2.1,1,0,.6,0xb8c9bd,.23,g);this.ball(-2.1,1,.03,.3,0xab96c1,.35,g);for(let j=0;j<4;j++)this.line([-2.3+j*.13,.9,.1],[-2.3+j*.13,1.13,.1],.025,j<2?0x93b8d1:0xdab08a,g);},[-2.1,1,.2]);
 this.part(1,g=>{this.ball(0,1,0,.6,0xb8c9bd,.23,g);for(let j=0;j<4;j++)this.chromosome(g,-.3+j*.2,1,.1,j%2?.13:.18,j<2?0x93b8d1:0xdab08a,true);},[0,1,.2]);
 this.part(2,g=>{this.ball(2.1,1,0,.6,0xb8c9bd,.23,g);for(let j=0;j<4;j++)this.chromosome(g,1.8+j*.2,.8+(j%2)*.3,.1,j%2?.13:.18,j<2?0x93b8d1:0xdab08a,true);},[2.1,1,.2]);
 this.part(3,g=>{this.ball(-2.1,-1,0,.6,0xb8c9bd,.23,g);for(let j=0;j<4;j++){this.chromosome(g,-2.1,-1.35+j*.23,.1,.10,j<2?0x93b8d1:0xdab08a,true);for(let s of [-1,1])this.line([-2.1+s*.5,-1,0],[-2.1,-1.35+j*.23,.1],.009,0xcbd2ac,g);}},[-2.1,-1,.2]);
 this.part(4,g=>{this.ball(0,-1,0,.65,0xb8c9bd,.23,g);for(let s of [-1,1])for(let j=0;j<4;j++){let c=this.chromosome(g,s*.26,-1.35+j*.23,.1,.08,j<2?0x93b8d1:0xdab08a,false);this.anim.push(t=>c.position.x=s*(.15+t*.23));}},[0,-1,.2]);
 this.part(5,g=>{for(let s of [-1,1]){this.ball(2.1+s*.38,-1,0,.36,0xb8c9bd,.3,g);this.ball(2.1+s*.38,-1,.08,.18,0xab96c1,.4,g);for(let j=0;j<4;j++)this.line([1.97+s*.38+j*.08,-1.05,.2],[1.97+s*.38+j*.08,-.94,.2],.015,j<2?0x93b8d1:0xdab08a,g);}},[2.5,-1,.2]);};
const previous=Atlas3D.prototype.build;Atlas3D.prototype.build=function(scene,p){if(scene!=='reproductive_anatomy')return previous.call(this,scene,p);const d=BIO_DATA.details.find(d=>d.id===window.BIO_CURRENT_ID);if(!d)return;const save=this.part;this.part=function(i,fn,anchor){if(i>p)return;let g=new THREE.Group();this.root.add(g);fn(g);this.reg(d.parts[i].name,d.parts[i].structure+' '+d.parts[i].function,g);};P[{ovary:'ovaryDetail',follicle:'follicleDetail',ovulation:'ovulationDetail',tubal:'tubalDetail',germMitosis:'germMitosisDetail',polarII:'polarIIDetail'}[d.kind]].call(this);this.part=save;};
})();
(()=>{const P=SubcellularRenderer.prototype,old=P.make;P.make=function(kind){if(kind!=='meioticPair')return old.call(this,kind);
this.part(0,g=>this.ball(-.75,0,0,1.25,0xddbdaf,.3,g),[-1.8,0,0]);
this.part(1,g=>this.ball(1.38,.1,0,.45,0xb9c6bb,.4,g),[1.8,.1,0]);
this.part(2,g=>{for(let j=0;j<2;j++){let c=this.chromosome(g,-.35+j*.30,0,.3,j?.20:.28,j?0xdda785:0x88b7d3,true);c.rotation.z=Math.PI/2;}},[-.2,.1,.3]);
this.part(3,g=>{for(let j=0;j<2;j++)this.chromosome(g,1.26+j*.22,.1,.25,j?.13:.17,j?0xddb294:0x9ac9e5,true);},[1.38,.1,.25]);
this.part(4,g=>{for(let s of [-1,1]){this.ball(-.2,s*.7,.1,.06,0xd1c696,1,g);for(let j=0;j<2;j++)this.line([-.2,s*.7,.1],[-.35+j*.3,s*.1,.3],.012,0xbdcdb6,g);}},[-.2,.55,.2]);
this.part(5,g=>{this.tube([[-1.4,-1.35,0],[0,-1.5,0],[1.8,-.65,0]],.02,0xd3beda,g);},[.6,-1.2,0]);
this.part(6,g=>{this.ball(1.8,-1.1,0,.19,0xc5abcb,.6,g);for(let j=0;j<2;j++)this.chromosome(g,1.74+j*.11,-1.1,.15,.065,j?0xdda785:0x88b7d3,false);this.line([1.8,-.7,0],[1.8,-.9,0],.015,0xc1c6a3,g);},[1.8,-1.1,.1]);};})();
(()=>{const P=SubcellularRenderer.prototype,old=P.make;P.make=function(kind){return kind==='polarII'?this.polarIIDetail():old.call(this,kind);};
P.polarIIDetail=function(){let s=this.step,done=this.complete,late=done||s>=2;
this.part(0,g=>{this.ball(-.3,0,0,1.4,0xe1beac,.28,g);this.shell(1.73,0xc3b3d2,g,.16).position.x=-.3;this.ball(1.15,.75,.1,.11,0xbda5c8,1,g);if(!late){for(let j=0;j<2;j++){let c=this.chromosome(g,.55+j*.22,0,.2,j?.17:.23,j?0xd8ad87:0x8ab7cf,true);c.rotation.z=Math.PI/2;}for(let z of [-1,1])for(let j=0;j<2;j++)this.line([.65,z*.55,0],[.55+j*.22,z*.06,.2],.012,0xb4c6a8,g);}},[-.4,1,.2]);
this.part(1,g=>{this.ball(-1.8,.4,0,.08,0xd9ca9c,1,g);this.line([-1.75,.4,0],[-1.3,.3,0],.02,0xe1d7ad,g);},[-1.8,.4,0]);
this.part(2,g=>{for(let side of [-1,1])for(let j=0;j<2;j++){let y=side*.35,x=.5+j*.22;if(s>=4||done){x=side>0?1.10+j*.12:.20+j*.22;y=side>0?-.95:-.15;}let c=this.chromosome(g,x,y,.25,j?.13:.17,j?0xd8ad87:0x8ab7cf,false);if(!done&&s===2)this.anim.push(t=>c.position.y=side*(.1+t*.35));}},[.6,.35,.3]);
this.part(3,g=>{let p=this.ball(1.05,-.85,0,.24,0xe0bdac,.4,g);this.line([.91,-.65,0],[1.13,-.74,0],.018,0xc79aaf,g);},[1.1,-.85,.1]);
this.part(4,g=>{this.ball(1.10,-.95,.1,.17,0xc3b0cd,.36,g);this.line([1.31,-.77,.1],[1.45,-.81,.1],.015,0xdfcba8,g);},[1.3,-.95,.2]);
this.part(5,g=>{this.ball(.30,-.15,.1,.42,0xa991ba,.3,g);},[.3,-.15,.5]);
this.part(6,g=>{this.line([1.15,.88,.1],[1.65,1.08,.1],.012,0xd2bc9e,g);this.line([1.24,-1.05,.1],[1.65,-1.24,.1],.012,0xd2bc9e,g);},[1.15,.75,.1]);};})();
