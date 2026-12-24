"use client";

/* HEREBY · yürüyen açılış (24 Ara 2026, taslak)
   Sayfayı kaydırdıkça gece bir sokakta yürünür, ışıklı noktaya yaklaşılır; satır yalnız varınca açılır.
   Sokak çizimdir (WebGL, ekran kartında canlı çizilir), gerçek bir yer değildir. Kaydırma durunca çizim de durur.
   Hareketi azalt açıksa ya da WebGL yoksa: yürüyüş yok, aynı metinler alt alta durur. */

import { useEffect, useRef, type ReactNode } from "react";

const VS = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
const FS = `
precision highp float;
uniform vec2 uR; uniform float uZ; uniform float uA; uniform float uP;
const float ZD=112.; const float PER=15.; const float CL=8.;
float h1(float n){return fract(sin(n*127.1+3.7)*43758.5453);}
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float bend(float z){float k=1.-smoothstep(70.,104.,z);return 4.2*sin(z*.045)*k*smoothstep(0.,14.,z);}
float box(vec3 p,vec3 b){vec3 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.);}
// lambalar: iki yana sırayla dizilir
vec3 lamba(float i){float z=i*PER+7.;float s=mod(i,2.)<.5?1.:-1.;return vec3(bend(z)+s*2.75,4.5,z);}
vec3 sonLamba(){return vec3(0.,7.35,ZD+1.7);}
vec3 nokta(){return vec3(0.,.82,ZD+1.4);}
float evler(vec3 p){
  p.x-=bend(p.z);
  float s=p.x<0.?-1.:1.; float ax=abs(p.x);
  float id=floor(p.z/CL); float zl=p.z-(id+.5)*CL;
  float r=h1(id*2.+s*.5); float r2=h1(id*3.3+s*7.); float r3=h1(id*5.1+s*2.);
  float H=6.6+floor(r*3.)*2.7; float fx=3.95+r2*.55;
  float d=box(vec3(ax-fx-4.,p.y-H*.5,zl),vec3(4.,H*.5,CL*.5-.03));
  d=min(d,box(vec3(ax-fx-3.9,p.y-H,zl),vec3(4.12,.12,CL*.5-.01)));
  d=min(d,box(vec3(ax-fx-3.95,p.y-3.05,zl),vec3(4.02,.07,CL*.5-.02)));
  if(r3>.42) d=min(d,box(vec3(ax-fx,p.y-4.75,zl-(r-.5)*1.6),vec3(.78,1.55,1.45))-.02);
  float kenar=CL*.5-abs(zl)+.12;
  return min(d,max(kenar,.12));
}
float son(vec3 p){return box(p-vec3(0.,6.,ZD+6.5),vec3(16.,6.,4.));}
float direk(vec3 p){
  float i=floor(p.z/PER); vec3 L=lamba(i); float s=mod(i,2.)<.5?1.:-1.;
  if(L.z>ZD-9.) return 9.;
  vec2 q=p.xz-vec2(L.x+s*.55,L.z);
  float d=max(length(q)-(.045+.05*smoothstep(1.,0.,p.y)),p.y-4.75);
  d=min(d,box(p-vec3(L.x+s*.27,4.74,L.z),vec3(.3,.025,.025)));
  d=min(d,box(p-vec3(L.x,4.66,L.z),vec3(.17,.05,.17)));
  return min(d,max(.3,min(p.z-i*PER,(i+1.)*PER-p.z)+.2));
}
float map(vec3 p){
  float d=min(evler(p),son(p));
  d=min(d,direk(p));
  float ax=abs(p.x-bend(p.z));
  d=min(d,p.y-.13*smoothstep(3.0,3.04,ax));
  vec3 b=sonLamba();
  d=min(d,box(p-b-vec3(0.,.2,.35),vec3(.03,.03,.45)));
  d=min(d,box(p-b-vec3(0.,.12,0.),vec3(.2,.04,.2)));
  return d;
}
vec3 nrm(vec3 p){vec2 e=vec2(.012,0.);float d=map(p);
  return normalize(vec3(map(p+e.xyy)-map(p-e.xyy),map(p+e.yxy)-map(p-e.yxy),map(p+e.yyx)-map(p-e.yyx))+1e-6);}
vec3 gok(vec3 rd){
  float y=clamp(rd.y,0.,1.);
  vec3 c=mix(vec3(.075,.235,.33),vec3(.026,.085,.17),smoothstep(0.,.34,y));
  c=mix(c,vec3(.008,.026,.056),smoothstep(.22,.85,y));
  float b=ns(rd.xy/(rd.z+.4)*vec2(3.,8.)+4.);
  return c*(.86+.28*b);
}
const vec3 ISIK=vec3(.80,.93,1.);
vec3 isikla(vec3 p,vec3 n){
  vec3 c=vec3(.050,.105,.185)*(.42+.38*n.y+.2*max(-n.z,0.));
  float k=floor(p.z/PER);
  for(int j=-1;j<=1;j++){
    vec3 L=lamba(k+float(j)); if(L.z>ZD-9.||L.z<0.) continue;
    vec3 v=L-p; float d2=dot(v,v);
    c+=ISIK*max(dot(n,v)/sqrt(d2)*.85+.15,0.)*5.4/(1.6+d2);
  }
  vec3 v=sonLamba()-p-vec3(0.,0.,.5); float d2=dot(v,v);
  c+=ISIK*uA*max(dot(n,v)/sqrt(d2)*.8+.2,0.)*6.6/(4.5+d2);
  v=nokta()-p-vec3(0.,0.,.5); d2=dot(v,v);
  c+=vec3(1.,.16,.11)*max(dot(n,v)/sqrt(d2)*.7+.3,0.)*2.3/(.8+d2);
  return c;
}
vec3 yuzey(vec3 p,vec3 n,float t,out float islak){
  islak=0.; vec3 al; vec3 ek=vec3(0.);
  float x=p.x-bend(p.z); float s=x<0.?-1.:1.;
  float id=floor(p.z/CL); float r=h1(id*2.+s*.5), r2=h1(id*3.3+s*7.);
  float yum=clamp(t*.007,.006,.12);
  if(n.y>.7&&p.y<.3){
    vec2 q=vec2(x,p.z)*vec2(2.6,3.6); float sat=floor(q.y); q.x+=mod(sat,2.)*.5;
    vec2 f=abs(fract(q)-.5); float tas=h2(floor(q));
    float derz=smoothstep(.5,.5-yum*3.-.05,max(f.x,f.y));
    float uz=exp(-t*.06);
    al=vec3(.17,.23,.30)*(.62+.5*tas*uz+.2*(1.-uz))*mix(1.,.35+.65*derz,uz);
    if(abs(x)>3.0) al=vec3(.20,.27,.35)*(.85+.15*ns(p.xz*5.));
    islak=mix(.25,.95,smoothstep(.34,.66,ns(p.xz*vec2(.55,.32)+9.)));
    if(abs(x)>3.0) islak*=.4;
    // halkalar: yaklaştıkça noktanın çevresinde daralır
    float rr=length(vec2(p.x,p.z-ZD-1.4)); float R=mix(15.,2.1,uP);
    float w=.02+t*.0022; float hal=0.;
    for(int k=1;k<=3;k++){float q2=R*float(k)/3.; hal+=smoothstep(w*1.8,w*.3,abs(rr-q2))*(1.15-.25*float(k));}
    ek+=vec3(.25,.72,.75)*hal*1.5;
    return isikla(p,n)*al+ek;
  }
  if(p.z>ZD+2.2){ // son duvar: satırın okunduğu yer, boş sıva
    al=vec3(.19,.29,.41)*(.80+.26*ns(p.xy*1.7)+.12*ns(p.xy*9.));
    al*=1.-.35*smoothstep(1.1,0.,p.y);
    return isikla(p,n)*al;
  }
  vec3 boya=mix(vec3(.17,.27,.39),vec3(.27,.36,.45),r2); if(r<.33) boya=vec3(.13,.29,.36);
  boya*=.82+.3*ns(vec2(p.z,p.y)*1.3)+.08*ns(vec2(p.z,p.y)*11.);
  al=boya;
  if(abs(n.x)>.6&&p.y>.15){
    float zl=p.z-(id+.5)*CL;
    if(p.y>3.2){
      vec2 g=vec2(zl/1.55,(p.y-3.2)/2.7); vec2 gi=floor(g); vec2 f=fract(g)-vec2(.5,.52);
      vec2 a=abs(f)*vec2(1.55,2.7); vec2 hb=vec2(.42,.80);
      float ic=smoothstep(yum,-yum,max(a.x-hb.x,a.y-hb.y));
      float cer=smoothstep(yum,-yum,max(a.x-hb.x-.09,a.y-hb.y-.09))-ic;
      al*=1.+cer*.55;
      float acik=step(.80,h2(gi+vec2(id*3.,s*5.)));
      float bol=smoothstep(.02+yum,.0,min(a.x,abs(f.y*2.7-.3)));
      float perde=.45+.55*smoothstep(-.8,.8,f.y*2.7+ns(vec2(zl*7.,id))*.7);
      vec3 cam=vec3(.03,.07,.12);
      al=mix(al,cam,ic); ek+=ic*acik*(1.-bol*.75)*perde*mix(vec3(.38,.62,.78),vec3(.62,.80,.90),h2(gi+id))*.85;
    } else {
      float k=h1(id*9.+s); float kap=smoothstep(yum,-yum,max(abs(zl-(k-.5)*3.)-.55,p.y-2.35));
      float kep=smoothstep(yum,-yum,max(abs(abs(zl-(k-.5)*3.)-2.05)-.85,abs(p.y-1.5)-.95));
      al=mix(al,vec3(.06,.12,.18),kap);
      al=mix(al,vec3(.11,.19,.27)*(.7+.3*step(.5,fract(p.y*7.))),kep*.9*exp(-t*.03)+kep*.1);
    }
  }
  return isikla(p,n)*al+ek;
}
vec3 parla(vec3 ro,vec3 rd,float tm,float kat){
  vec3 c=vec3(0.); float k0=floor((ro.z-7.)/PER);
  for(int j=0;j<8;j++){
    vec3 L=lamba(k0+float(j)); if(L.z>ZD-9.||L.z<0.) continue;
    float t=dot(L-ro,rd); if(t<0.||t>tm+.5) continue;
    vec3 q=ro+rd*t-L; float d2=dot(q,q);
    c+=ISIK*(.022/(d2+.012)+.05/(d2+.7))*exp(-t*.026);
  }
  vec3 L=sonLamba(); float t=dot(L-ro,rd);
  if(t>0.&&t<tm+.6){vec3 q=ro+rd*t-L;float d2=dot(q,q);c+=ISIK*uA*(.030/(d2+.016)+.06/(d2+.9));}
  L=nokta(); t=dot(L-ro,rd);
  if(t>0.&&t<tm+.6){vec3 q=ro+rd*t-L;float d2=dot(q,q);float w=.011+t*t*.000014;
    c+=vec3(1.,.15,.10)*(w/(d2+w*2.)*.8+.045/(d2+.35));}
  return c*kat;
}
float yuru(vec3 ro,vec3 rd,float mx,int n){
  float t=.05; for(int i=0;i<110;i++){ if(i>=n) break; float d=map(ro+rd*t); if(d<.0012*t+.001||t>mx) break; t+=d*.86; } return t;}
vec3 sis(vec3 c,vec3 rd,float t){float f=1.-exp(-t*t*.00026-t*.004);
  return mix(c,mix(vec3(.030,.095,.155),gok(vec3(rd.x,.06,rd.z)),.5),f*.92);}
void main(){
  vec2 u=(gl_FragCoord.xy*2.-uR)/uR.y; float en=uR.x/uR.y;
  float ad=uZ*1.45; float yak=smoothstep(ZD-26.,ZD-8.,uZ);
  vec3 ro=vec3(bend(uZ)+.05*sin(ad*.5)*(1.-yak),1.68+.028*abs(sin(ad))*(1.-yak),uZ);
  float zb=uZ+13.; vec3 ta=vec3(mix(bend(zb),0.,yak),mix(2.15,2.75,yak),zb);
  vec3 f=normalize(ta-ro),r=normalize(cross(vec3(0,1,0),f)),up=cross(f,r);
  float fov=mix(1.35,1.45,smoothstep(1.5,.6,en));
  vec3 rd=normalize(f*fov+r*u.x+up*u.y);
  float mx=130.; float t=yuru(ro,rd,mx,110); vec3 col;
  if(t>mx) {col=gok(rd);}
  else{
    vec3 p=ro+rd*t,n=nrm(p); float isl; col=yuzey(p,n,t,isl);
    if(isl>0.){
      vec2 q=p.xz*vec2(5.,3.); float dal=.030/(1.+t*.05);
      vec3 nn=normalize(vec3((ns(q)-.5)*dal,1.,(ns(q+31.)-.5)*dal*3.));
      vec3 rr=reflect(rd,nn); float t2=yuru(p+vec3(0.,.02,0.),rr,60.,36); vec3 c2;
      if(t2>60.) c2=gok(rr); else{vec3 p2=p+rr*t2;float bos;c2=sis(yuzey(p2,nrm(p2),t+t2,bos),rr,t2);}
      c2+=parla(p,rr,t2,1.);
      float fr=.13+.87*pow(1.-max(dot(-rd,nn),0.),3.);
      col+=c2*fr*isl*1.15;
    }
    col=sis(col,rd,t);
  }
  col+=parla(ro,rd,t,1.);
  col=col*1.35; col=(col*(2.51*col+.03))/(col*(2.43*col+.59)+.14);
  col=pow(clamp(col,0.,1.),vec3(.4545*1.12));
  vec3 N=nokta(); float nt=dot(N-ro,rd);
  if(nt>0.&&nt<t+.4){float nr=.10+nt*.0011; col=mix(col,vec3(.898,.220,.173),smoothstep(nr,nr*.72,length(ro+rd*nt-N)));}
  vec2 v=gl_FragCoord.xy/uR-.5; col*=1.-dot(v,v)*.55;
  col+=(h2(gl_FragCoord.xy+uZ)-.5)*.016;
  gl_FragColor=vec4(col,1.);
}`;

const ZD = 112;
const yumusak = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

function cizici(cv: HTMLCanvasElement) {
  const gl = cv.getContext("webgl", { antialias: false, alpha: false, powerPreference: "high-performance" });
  if (!gl) return null;
  const pr = gl.createProgram()!;
  for (const [tur, src] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]] as const) {
    const s = gl.createShader(tur)!; gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.error("hereby sahnesi:", gl.getShaderInfoLog(s)); return null; }
    gl.attachShader(pr, s);
  }
  gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
  gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const a = gl.getAttribLocation(pr, "a"); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  const u = (n: string) => gl.getUniformLocation(pr, n);
  const uR = u("uR"), uZ = u("uZ"), uA = u("uA"), uP = u("uP");
  return (yol: number, acik: number) => {
    gl.viewport(0, 0, cv.width, cv.height);
    gl.uniform2f(uR, cv.width, cv.height); gl.uniform1f(uZ, 1 + yol * (ZD - 7.5)); gl.uniform1f(uA, acik); gl.uniform1f(uP, yol);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
}

export type YuruyusMetni = {
  baslik: [string, string, string]; alt: string; not: string;
  adimlar: [string, string]; satir: string; kaynak: string; burada: string; ondalik: string;
};

export function HerebyYuruyus({ m, rozetler, children }: { m: YuruyusMetni; rozetler: ReactNode; children?: ReactNode }) {
  const kok = useRef<HTMLElement>(null);
  const tuval = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = kok.current!, cv = tuval.current!;
    const sakin = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ciz = cizici(cv);
    if (!ciz) { el.dataset.duz = "1"; return; }
    if (sakin) el.dataset.duz = "1";
    const katlar = [...el.querySelectorAll<HTMLElement>("[data-kat]")];
    const uzak = el.querySelector<HTMLElement>("[data-uzak]")!;
    let olcek = 1, simdi = -1, hedef = 0, kare = 0, agir = 0, son = 0;

    const boyut = () => {
      const w = cv.clientWidth, h = cv.clientHeight;
      const k = Math.min(Math.min(devicePixelRatio, 1.5), Math.sqrt(1_100_000 / (w * h))) * olcek;
      const W = Math.round(w * k), H = Math.round(h * k);
      if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    };
    const olc = () => { const r = el.getBoundingClientRect(); hedef = sakin ? 1 : Math.min(1, Math.max(0, -r.top / (r.height - innerHeight))); };
    const yaz = (p: number) => {
      const yol = yumusak(-0.04, 0.84, p) , acik = yumusak(0.79, 0.87, p);
      ciz(Math.min(1, Math.max(0, yol)), acik);
      if (sakin) return;
      const g = [1 - yumusak(0.07, 0.14, p), yumusak(0.2, 0.26, p) * (1 - yumusak(0.38, 0.44, p)), yumusak(0.5, 0.56, p) * (1 - yumusak(0.68, 0.74, p)), yumusak(0.84, 0.92, p)];
      katlar.forEach((k, i) => { k.style.opacity = String(g[i]); k.style.visibility = g[i] < 0.02 ? "hidden" : "visible"; if (i === 3) k.style.filter = `blur(${((1 - g[3]) * 14).toFixed(1)}px)`; });
      const mt = 1200 - 900 * Math.min(1, p / 0.8);
      uzak.textContent = mt <= 301 ? m.burada : mt >= 1000 ? `${(mt / 1000).toFixed(1).replace(".", m.ondalik)} km` : `${Math.round(mt / 10) * 10} m`;
      el.dataset.vardi = mt <= 301 ? "1" : "0";
    };
    const don = (zaman: number) => {
      kare = 0;
      const dt = son ? zaman - son : 16; son = zaman;
      // yavaş ekran kartında çözünürlük kendiliğinden iner
      if (dt > 30 && dt < 400) { if (++agir > 6 && olcek > 0.45) { olcek *= 0.8; agir = 0; boyut(); } } else agir = Math.max(0, agir - 1);
      if (simdi < 0) simdi = hedef;
      const fark = hedef - simdi;
      simdi = Math.abs(fark) < 0.0002 ? hedef : simdi + fark * (1 - Math.exp(-Math.min(dt, 50) / 110));
      yaz(simdi);
      if (simdi !== hedef) kare = requestAnimationFrame(don); else son = 0;
    };
    const iste = () => {
      olc();
      const r = el.getBoundingClientRect(), icinde = r.bottom > 70;
      document.documentElement.toggleAttribute("data-hereby-gece", icinde);
      if (r.bottom > 0 && !kare) kare = requestAnimationFrame(don);
    };
    const yeni = () => { boyut(); simdi = -1; iste(); };
    boyut(); iste();
    addEventListener("scroll", iste, { passive: true }); addEventListener("resize", yeni);
    return () => { removeEventListener("scroll", iste); removeEventListener("resize", yeni); cancelAnimationFrame(kare); document.documentElement.removeAttribute("data-hereby-gece"); };
  }, [m]);

  return (
    <section ref={kok} className="hy">
      <div className="hy-ekran">
        <canvas ref={tuval} className="hy-tuval" aria-hidden />
        <div className="hy-golge" aria-hidden />
        <div className="hy-kat hy-bas" data-kat>
          <h1>{m.baslik[0]} {m.baslik[1]} {m.baslik[2]}</h1>
          <p>{m.alt}</p>
          {rozetler}
          <small>{m.not}</small>
        </div>
        <p className="hy-kat hy-adim" data-kat>{m.adimlar[0]}</p>
        <p className="hy-kat hy-adim" data-kat>{m.adimlar[1]}</p>
        <figure className="hy-kat hy-satir" data-kat>
          <blockquote lang="tr">{m.satir}</blockquote>
          <figcaption>{m.kaynak}</figcaption>
          <div className="hy-indir">{children}</div>
        </figure>
        <p className="hy-ad">hereby<b>.</b></p>
        <p className="hy-uzak" aria-hidden><i /><span data-uzak>1{m.ondalik}2 km</span></p>
      </div>
      <style>{`
        .hy { --hy-k:max(1.25rem,calc((100vw - 1100px)/2)); position:relative; height:520vh; background:#0b1a2e; color:#eaf2f9; }
        .hy-ekran { position:sticky; top:0; height:100vh; height:100lvh; overflow:hidden; background:linear-gradient(180deg,#07121f 0%,#12344f 55%,#0b1a2e 100%); }
        .hy-tuval { position:absolute; inset:0; width:100%; height:100%; display:block; }
        .hy-golge { position:absolute; inset:0; pointer-events:none; background:linear-gradient(0deg,rgba(5,13,24,.80) 0%,rgba(5,13,24,.42) 34%,rgba(5,13,24,0) 62%); }
        .hy-kat { position:absolute; margin:0; left:var(--hy-k); right:var(--hy-k); bottom:clamp(6.5rem,15vh,8.5rem); }
        .hy-kat + .hy-kat { opacity:0; visibility:hidden; }
        .hy h1, .hy-adim, .hy blockquote { font-family:var(--font-manset),Georgia,serif; font-weight:400; text-wrap:balance; color:#fff; }
        .hy h1 { font-size:clamp(2.9rem,7.4vw,6rem); line-height:1; letter-spacing:-.02em; max-width:11ch; margin:0 0 1.3rem; }
        .hy-bas p { font-size:clamp(1rem,1.5vw,1.2rem); line-height:1.6; max-width:34rem; margin:0 0 1.7rem; color:#d3e2f0; }
        .hy-bas small { display:block; margin-top:1rem; font-size:.88rem; color:#b4c9dd; }
        .hy-adim { font-size:clamp(1.9rem,4.2vw,3.5rem); line-height:1.14; letter-spacing:-.012em; max-width:20ch; }
        .hy-satir { top:0; bottom:0; display:flex; flex-direction:column; justify-content:center; align-items:center; text-align:center; padding:18vh 0 0; justify-content:flex-start; }
        .hy-indir { position:absolute; left:0; right:0; bottom:clamp(6rem,12.5vh,7.5rem); }
        .hy blockquote { margin:0; font-size:clamp(1.9rem,4.4vw,3.9rem); line-height:1.16; letter-spacing:-.012em; max-width:19ch; text-shadow:0 2px 30px rgba(4,12,22,.55); }
        .hy figcaption { margin:1.1rem 0 0; font-size:1rem; color:#d3e2f0; }
        .hy-bas > div { justify-content:flex-start !important; margin-inline:0 !important; }
        .hy-ad { position:absolute; margin:0; left:var(--hy-k); bottom:clamp(2rem,4.7vh,3rem); font-family:var(--font-manset),Georgia,serif; font-size:1.7rem; line-height:1; color:#fff; }
        .hy-ad b { color:#e5382c; font-weight:400; }
        .hy-uzak { position:absolute; margin:0; right:var(--hy-k); bottom:clamp(2.2rem,5vh,3.2rem); display:flex; align-items:center; gap:.65rem; font-family:var(--font-etiket),system-ui,sans-serif; font-weight:600; font-size:1.05rem; font-variant-numeric:tabular-nums; }
        .hy-uzak i { width:.62rem; height:.62rem; border-radius:50%; background:#e5382c; }
        .hy a:focus-visible { outline:2px solid #3fb8c0; outline-offset:4px; border-radius:12px; }
        @media (max-width:640px) { .hy { height:440vh } .hy-kat { bottom:6.5rem } .hy-satir { bottom:0; padding-top:20vh } }
        /* yürüyüşsüz hâl */
        .hy[data-duz="1"] { height:auto; }
        .hy[data-duz="1"] .hy-ekran { position:relative; height:auto; min-height:100vh; padding:7rem clamp(1.25rem,5vw,4.5rem) 4rem; display:grid; gap:4rem; }
        .hy[data-duz="1"] .hy-golge { background:rgba(5,13,24,.58); }
        .hy[data-duz="1"] .hy-kat { position:relative; inset:auto; opacity:1; visibility:visible; padding:0; }
        .hy[data-duz="1"] .hy-indir { position:static; margin-top:2rem; }
        .hy[data-duz="1"] :is(.hy-uzak,.hy-ad) { display:none; }
        /* üst çubuk sahnenin üstünde durur; Android şeridi sahnede (düğmeler zaten ekranda) çıkmaz */
        body:has(.hy) .gz-bas.gz-bas { position:absolute; top:0; left:0; right:0; margin-inline:auto; z-index:5; border-bottom-color:rgba(234,242,249,.16) !important; }
        body:has(.hy) .gz-bas.gz-bas :is(a,button,span) { color:#eaf2f9 !important; }
        html[data-hereby-gece] main > [role="region"][aria-label^="hereby"] { display:none !important; }
      `}</style>
    </section>
  );
}
