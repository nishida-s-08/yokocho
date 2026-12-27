export const COMMON = `
precision highp float;
uniform float T; uniform float on[8]; uniform vec3 gc[8]; uniform vec3 gp[8]; uniform float mx[8];
float h1(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
float fb(vec2 p){ float s=0.,a=.5; for(int i=0;i<4;i++){ s+=a*n2(p); p=p*2.03+17.1; a*=.5; } return s; }
vec3 haze(vec3 c,float d){ vec3 h=vec3(.006,.008,.014)+gc[6]*on[6]*.012+gc[0]*on[0]*.006; return mix(c,h,1.-exp(-d*.022)); }`;
export const V_S = `attribute vec4 l0,l1; attribute vec3 col; attribute vec4 aux; varying vec3 vp,vn,vc,vw; varying vec4 a0,a1,vx;
void main(){ vp=position; vn=normal; vc=col; vx=aux; a0=l0; a1=l1; vec4 w=modelMatrix*vec4(position,1.); vw=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`;
export const F_S = COMMON + `varying vec3 vp,vn,vc,vw; varying vec4 a0,a1,vx; uniform sampler2D R, A; uniform vec2 res; uniform vec3 eye; uniform float refl;
float hgt(vec2 q,int m){ if(m==1) return fb(q*9.)*.5+fb(q*41.)*.25; if(m==2) return .5*n2(vec2(q.x*70.,q.y*3.))+.2*n2(q*vec2(190.,9.)); if(m==11){ vec2 b=q/vec2(.21,.07); b.x+=.5*mod(floor(b.y),2.); vec2 f=abs(fract(b)-.5); return smoothstep(.49,.44,f.x)*smoothstep(.49,.38,f.y)*.8+.3*n2(q*60.); } if(m==4){ vec2 f=abs(fract(q/.10)-.5); return smoothstep(.49,.45,max(f.x,f.y)); } if(m==0) return n2(q*110.)*.7+n2(q*47.)*.4; return .3*n2(q*50.); }
void main(){ int m=int(vx.x+.5); vec3 n=normalize(vn), v=eye-vw; float d=length(v); v/=d; vec2 q=abs(n.x)>.5?vec2(vp.z,vp.y):abs(n.y)>.5?vp.xz:vp.xy; vec3 al=vc; float E[8]; 
  E[0]=a0.x;E[1]=a0.y;E[2]=a0.z;E[3]=a0.w;E[4]=a1.x;E[5]=a1.y;E[6]=a1.z;E[7]=a1.w;
  float gl=0., e=.004; vec3 tu=abs(n.x)>.5?vec3(0,0,1):vec3(1,0,0), tv=abs(n.y)>.5?vec3(0,0,1):vec3(0,1,0);
  float fade=1./(1.+d*d*.03); float hh=hgt(q,m); vec3 bn=normalize(n-(tu*(hgt(q+vec2(e,0),m)-hh)+tv*(hgt(q+vec2(0,e),m)-hh))*(m==0?.5:m==4?.9:1.3)*fade);
  float dirt=fb(q*1.3+3.), streak=fb(vec2(q.x*7.,q.y*.55));
  if(m==1){ al*=.62+.6*dirt; al*=mix(1.,.45,smoothstep(.45,.75,streak)*smoothstep(.2,2.,vp.y)); al*=mix(.45,1.,smoothstep(0.,.9,vp.y+dirt*.5)); { vec2 cq=q+.10*vec2(fb(q*3.),fb(q*3.+5.)); float cr=abs(cq.x-1.7*floor(cq.x/1.7)-.8-.12*sin(cq.y*2.3)); al*=1.-.6*smoothstep(.007,.0,cr)*smoothstep(.45,.6,n2(q*.9+4.)); } if(vp.y<1.05) al*=.8; }
  else if(m==2){ float pl=floor(q.x/.13); al*=.65+.7*h1(vec2(pl,3.)); al*=.7+.6*n2(vec2(q.x*46.,q.y*2.6+pl)); al*=mix(.35,1.,smoothstep(.0,.05,abs(fract(q.x/.13)-.0))); gl=.10; }
  else if(m==3){ float w=abs(n.y)>.5?q.x:q.x; float c=abs(n.x)>.5&&vx.w>.5?sin(vp.y*78.):sin((abs(n.y)>.5?vp.z:q.x)*80.); al*=.72+.42*c; al=mix(al,vec3(.20,.085,.035),smoothstep(.52,.75,dirt)*.75); gl=.22; }
  else if(m==4){ vec2 id=floor(q/.10); al*=.75+.5*h1(id); al=mix(vec3(.08,.075,.07),al,hh); gl=.55*hh; al*=.7+.5*dirt; }
  else if(m==11){ vec2 b=q/vec2(.21,.07); b.x+=.5*mod(floor(b.y),2.); al*=.6+.8*h1(floor(b)); al=mix(vec3(.13,.12,.11),al,smoothstep(.15,.6,hh)); al*=.55+.7*dirt; }
  else if(m==5){ al*=.8+.35*dirt; al=mix(al,vec3(.16,.07,.03),smoothstep(.62,.8,streak)*.6); gl=.28; if(vx.w>.5&&abs(n.x)>.5){ vec2 c=vec2(fract((vp.z-vx.z)/.5+.5)-.5,0.); float zc=vp.z-vx.z, yc=vp.y-vx.w+10.; float r=length(vec2(zc-.10,yc)); float f=smoothstep(.235,.225,r); al*=mix(1.,.10+.16*smoothstep(.3,.6,abs(fract(r*32.)-.5)*2.),f); } }
  else if(m==7){ vec2 g=vec2(fract(q.x/.11),fract(vp.y/.0965)); al*=.35+.9*step(.16,g.x)*step(.22,g.y)*.3+.5*step(g.y,.22); gl=.2; }
  else if(m==8){ al*=.6+.6*dirt+.2*n2(q*70.); }
  else if(m==12){ if(abs(n.x)>.5){ vec2 p=vec2((vp.z-vx.z)/vx.y*-sign(n.x)+.5,(vp.y-vx.w)/(vx.y*2.9)); float id=floor(mod(vx.z*-7.3+vx.y*31.,6.)); float ink=texture2D(A,vec2((id+clamp(p.x,.02,.98))/6.,p.y)).r; al*=.78+.3*dirt; al=mix(vec3(.05,.018,.014),al,ink); } }
  else if(m==9){ al*=.5+1.1*n2(q*40.); gl=.12; }
  vec3 c=vec3(0.); float rough=mix(24.,90.,step(.4,gl));
  for(int g=0;g<8;g++){ float i=E[g]; i=i*i*mx[g]; vec3 L=gp[g]-vp; float ld=length(L); L/=ld; float nl=max(dot(n,L),0.); float k=mix(1.,clamp(max(dot(bn,L),0.)/max(nl,.22),0.,1.9),step(.02,nl)*.85); vec3 w=gc[g]*on[g]*i; c+=al*w*k; if(gl>0.) c+=w*gl*pow(max(dot(bn,normalize(L+v)),0.),rough)*3.; }
  if(m==6){ c*=.10; vec3 w=vc*vx.z; int g=int(vx.y+.5); float o=on[g]; vec2 p=q; float cur=.6+.4*sin(p.x*52.+3.*n2(p*vec2(3.,1.))); float sh=fb(p*vec2(3.2,2.1)+float(g)*7.); float hy=fract(p.y*1.9+.35*float(g)); float shelf=mix(1.,.35,step(hy,.035))*mix(1.,.42,step(.42,h1(vec2(floor(p.x/.085),floor(p.y*1.9+.35*float(g)))))*step(hy,.12+.25*h1(vec2(floor(p.x/.085),7.)))*smoothstep(.5,.35,abs(fract(p.x/.085)-.5))); float top=smoothstep(.3,2.,vp.y); w*=mix(vec3(1.),vec3(1.,.66,.36),.7); c+=w*o*(.25+.8*smoothstep(.25,.75,sh))*mix(cur,shelf,step(.5,h1(vec2(float(g),floor(vp.z*.7)))))*(.45+.55*top)*1.05; c+=al*.004; }
  if(m==10&&abs(n.x)>.5){ vec2 p=vec2(-(vp.z+.3)/.92,(vp.y-.06)/1.82); float o=on[7]; vec3 face=vec3(.62,.66,.70); vec3 lit=vec3(0.); if(p.y>.47&&p.y<.95&&p.x>.07&&p.x<.93){ vec2 g=vec2((p.x-.07)/.86*7.,(p.y-.47)/.48*3.); vec2 id=floor(g),f=fract(g); float hx=h1(id+2.); vec3 can=.5+.5*cos(6.28*(hx*1.7+vec3(.0,.33,.6))); can=mix(can,vec3(1.),step(.62,h1(id+9.))*.7); float body=smoothstep(.34,.28,abs(f.x-.5))*step(.2,f.y)*step(f.y,.86); float shade=1.-pow(abs(f.x-.5)*2.6,2.)*.6; vec3 back=vec3(.85,.93,1.)*(.55+.45*f.y); lit=mix(back,can*shade*1.1+vec3(.12)*step(.4,fract(f.y*2.3)),body); lit*=mix(.35,1.,step(.10,f.y)); float btn=smoothstep(.17,.12,abs(f.x-.5))*step(abs(f.y-.055),.035); lit+=vec3(.2,.7,1.)*btn*1.4; } else { float slot=step(.62,p.x)*step(p.x,.86)*step(.27,p.y)*step(p.y,.42); lit=face*(.13)*(1.-.7*slot); float hole=step(.12,p.x)*step(p.x,.88)*step(.05,p.y)*step(p.y,.17); lit*=1.-.88*hole; lit+=vec3(.15,.9,.35)*.8*step(length((p-vec2(.70,.385))*vec2(.92,1.82)),.012); if(p.y>.955) lit=vec3(.55,.75,1.)*.9; } c=c*.25+lit*o*.85; }
  if(m==0&&refl<.5){ vec2 uv=gl_FragCoord.xy/res; float w=fb(vp.xz*vec2(.9,.55)+2.7); float pud=smoothstep(.46,.58,w); float edge=1.-smoothstep(1.2,1.5,abs(vp.x)); vec2 r1=vec2(n2(vp.xz*38.)-.5,n2(vp.xz*38.+7.)-.5), r2=vec2(n2(vp.xz*7.+T*.12)-.5,0.); vec2 of=mix(r1*vec2(.030,.055),r2*vec2(.004,.004),pud)/(1.+d*.12); float lod=mix(3.4,.6,pud);
    vec3 rf=vec3(0.); for(int i=0;i<5;i++){ float s=(float(i)-2.)*mix(.026,.0025,pud)/(1.+d*.1); rf+=textureLod(R,uv+of+vec2(0.,s),lod).rgb; } rf*=.2; float cs=max(v.y,0.); float F=.03+.97*pow(1.-cs,5.); c=c*mix(.85,.45,pud)+rf*mix(F*.95+.07,F+.09,pud)*mix(.7,1.,edge); }
  gl_FragColor=vec4(haze(c,d),1.); }`;
/* printed or lit sign faces */
export const V_T = `varying vec2 vu; varying vec3 vw; uniform float sway; uniform float T; void main(){ vu=uv; vec3 p=position; if(sway>0.){ float k=1.-uv.y; p.z+=sway*k*(sin(T*1.1+p.x*2.3)*.6+sin(T*1.9+p.x*5.1)*.3+.35); p.x+=sway*.25*k*sin(T*.9+p.x*3.); } vec4 w=modelMatrix*vec4(p,1.); vw=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`;
export const F_T = COMMON + `varying vec2 vu; varying vec3 vw; uniform sampler2D M; uniform int g; uniform float gain, kind; uniform vec3 eye; void main(){ vec4 t=texture2D(M,vu); vec3 a=t.rgb*t.rgb; float o=on[g]; vec3 amb=gc[7]*on[7]*.030+gc[0]*on[0]*.05+vec3(.006); vec3 c;
  if(kind<.5){ /* light box: tubes behind a plastic face */ float tube=.80+.20*pow(abs(cos(vu.x*6.283)),2.); float e=smoothstep(0.,.05,vu.x)*smoothstep(1.,.95,vu.x)*smoothstep(0.,.02,vu.y)*smoothstep(1.,.98,vu.y); c=a*(amb*2.+gain*o*tube*mix(.55,1.,e)); }
  else if(kind<1.5){ /* neon: tubes only */ if(t.a<.01) discard; float ta=t.a*t.a; c=a*ta*gain*o+ta*vec3(.03)*(1.-o); gl_FragColor=vec4(c,clamp(ta*(1.-.7*o),0.,1.)); return; }
  else if(kind<2.5){ /* cloth with light behind it */ float w=.65+.35*n2(vu*vec2(420.,180.)); float fold=.75+.35*sin(vw.x*21.+sin(T*1.1+vw.x*2.)*.6); c=a*w*(gc[6]*on[6]*(.55+.5*(1.-vu.y))*fold+amb*3.); if(t.a<.5) discard; }
  else { /* painted board under a lamp */ float s=.35+.9*exp(-pow((vu.x-.27)*4.2,2.))+.9*exp(-pow((vu.x-.73)*4.2,2.)); c=a*(gc[6]*on[6]*s*mix(.45,1.05,vu.y)*gain+amb*2.); }
  gl_FragColor=vec4(haze(c,length(eye-vw)),1.); }`;
/* paper lantern */
export const V_L = `varying vec2 vu; varying vec3 vn,vw; varying float vk; attribute float key; void main(){ vu=uv; vk=key; vec4 p=vec4(position,1.); vec3 n=normal;
#ifdef USE_INSTANCING
 p=instanceMatrix*p; n=mat3(instanceMatrix)*n;
#endif
 vec4 w=modelMatrix*p; vn=normalize(mat3(modelMatrix)*n); vw=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`;
export const F_L = COMMON + `varying vec2 vu; varying vec3 vn,vw; varying float vk; uniform sampler2D M; uniform vec3 eye; uniform int g; uniform vec3 paper; uniform float gain; void main(){ vec3 v=normalize(eye-vw); float f=max(dot(normalize(vn),v),0.); vec4 t=texture2D(M,vu); vec3 a=t.rgb*t.rgb*paper; float rib=.74+.26*pow(abs(sin(vu.y*3.14159*22.)),.6); float fib=.85+.3*n2(vu*vec2(160.,40.)); float hot=mix(.45,1.35,pow(f,1.3))*mix(.75,1.15,smoothstep(.0,.45,vu.y)*smoothstep(1.,.55,vu.y)); vec3 c=a*rib*fib*(gain*on[g]*hot+.05*on[0]+.03*on[7]+.01); if(vk>.5) c=vec3(.012,.010,.010)+gc[g]*on[g]*.02; gl_FragColor=vec4(haze(c,length(eye-vw)),1.); }`;
export const F_P = `precision highp float; varying vec2 vu; uniform sampler2D O; uniform vec2 res; uniform float T,vig;
float h1(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
vec3 aces(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
void main(){ vec2 u=vu; vec3 c=texture2D(O,u).rgb; vec3 b=textureLod(O,u,2.5).rgb*.07+textureLod(O,u,4.).rgb*.06+textureLod(O,u,5.3).rgb*.05+textureLod(O,u,6.6).rgb*.035; c=c*.86+b; float a=res.x/res.y; vec2 q=(u-.5)*vec2(min(a,1.6)/1.6,1.); c*=1.-vig*smoothstep(.25,.85,length(q)*1.25); float lu=dot(c,vec3(.3,.55,.15)); c=mix(vec3(lu),c,1.12); c=aces(max(c,0.)*1.0); c=pow(c,vec3(1./2.2)); c+=(h1(gl_FragCoord.xy+fract(T)*61.)-.5)*.018; gl_FragColor=vec4(c,1.); }`;
export const F_STEAM = COMMON + `varying vec2 vu; varying vec3 vw; void main(){ vec2 u=vu; float y=u.y; float n=fb(vec2(u.x*3.+sin(T*.3+y*3.)*.35,y*2.2-T*.35)); float m=smoothstep(.0,.25,y)*smoothstep(1.,.35,y)*smoothstep(.5,.12,abs(u.x-.5-(n-.5)*.3)); float a=m*smoothstep(.38,.75,n)*.30; vec3 c=gc[1]*on[1]*.35+gc[0]*on[0]*.22+gc[7]*on[7]*.06; gl_FragColor=vec4(c*a,a*.35); }`;
