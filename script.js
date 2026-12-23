/* ============ EDITE AQUI ============ */
const INICIO='2022-05-12T00:00:00';
/* x e y marcam a posição na árvore; não precisa mexer neles */
const bolas=[
 {
  "x": 326,
  "y": 337,
  "img": "fotos/foto1.jpg",
  "t": "Onde tudo começou",
  "d": "Engraçado pensar que, naquele momento, eu ainda não sabia o quanto você se tornaria importante na minha vida. Às vezes, as coisas mais bonitas começam sem que a gente perceba."
 },
 {
  "x": 475,
  "y": 374,
  "img": "fotos/foto2.jpg",
  "t": "Nossas melhores risadas",
  "d": "Se tem uma coisa que eu amo na nossa história são os momentos em que a gente simplesmente esquece do mundo e começa a rir de qualquer coisa. São esses momentos que tornam tudo tão nosso.",
  "video": "videos/video01.mp4"
 },
 {
  "x": 538,
  "y": 441,
  "img": "fotos/foto3.jpg",
  "t": "Se eu pudesse parar o tempo...",
  "d": "Se eu pudesse voltar a um único momento só para senti-lo novamente, talvez escolhesse esse. Não porque foi perfeito, mas porque foi nosso."
 },
 {
  "x": 217,
  "y": 520,
  "img": "fotos/gif1.gif",
  "t": "Cada lugar guarda uma história",
  "d": "Não vou esquecer de você nadando naquele lago bem no meio da cidade, do nosso passeio pela Rua do Lazer, da nossa ida à igreja conhecendo coisas novas, da nossa pizza quadrada e, claro, daquelas mentiras que eu contei para o corretor. 😂 Foram momentos muito especiais e que renderam ótimas memórias. Sempre que lembrar de Pirenópolis, vou lembrar de tudo isso e de como foi bom viver cada experiência ao seu lado",
  "fotos": [
   "fotos/lugar1.jpg",
   "fotos/lugar2.jpg",
   "fotos/lugar3.jpg"
  ]
 },
 {
  "x": 330,
  "y": 518,
  "img": "fotos/foto5.jpg",
  "t": "Algo que quero que você saiba",
  "d": "Pirenópolis, a chácara e o cinema... Cada um desses lugares guarda um pedacinho da nossa história. Seja você nadando naquele lago no meio da cidade, nossos passeios pela Rua do Lazer, a pizza quadrada e as histórias com o corretor, ou nossas conversas intermináveis na beira da piscina, acompanhadas pelo som da chuva. E como esquecer nossas idas ao cinema, sempre com aquele BK de companhia? São lugares que talvez pareçam comuns para outras pessoas, mas que, para nós, carregam momentos, risadas e lembranças que quero guardar para sempre. E espero que ainda possamos voltar a todos eles muitas e muitas vezes, criando novas histórias juntos."
 },
 {
  "x": 550,
  "y": 549,
  "img": "fotos/foto6.jpg",
  "t": "Todas as nossas primeiras vezes",
  "d": "E como não lembrar de tantos momentos que marcaram o começo da nossa história? Nosso primeiro beijo no Show Bar, acompanhado daquela pergunta que nunca vou esquecer. Nosso primeiro rodízio no JPS Pizza, que virou nosso favorito por um bom tempo (e que talvez tenhamos frequentado até demais 😂). A Dom Pedrito, onde te falei 'eu te amo' pela primeira vez e descobrimos que a baiana de chocolate é a melhor combinação que existe. E o Passeio das Águas, que guarda tantas lembranças, desde nossos primeiros filhos até o dia em que você me deu nossa primeira aliança. Foram tantas primeiras vezes especiais, e o melhor de tudo é saber que, mesmo depois de tantas delas, ainda temos muitas outras para viver.",
  "fotos": [
   "fotos/primeira1.jpg",
   "fotos/primeira2.jpg",
   "fotos/primeira3.jpg",
   "fotos/primeira4.jpg"
  ]
 },
 {
  "x": 494,
  "y": 585,
  "img": "fotos/foto7.jpg",
  "t": "Eu viveria novamente",
  "d": "Tem momentos que passam tão rápido que a gente só percebe a importância deles depois. Esse é um daqueles que eu gostaria de guardar em uma caixinha para poder visitar sempre que sentisse saudade."
 },
 {
  "x": 206,
  "y": 650,
  "img": "fotos/foto8.jpg",
  "t": "Você também me ensinou...",
  "d": "Obrigado por fazer parte de tantas descobertas que fiz ao seu lado.",
  "lista": [
   "A valorizar os pequenos momentos",
   "A encontrar felicidade nas coisas simples",
   "A estar presente"
  ]
 },
 {
  "x": 113,
  "y": 703,
  "img": "fotos/foto9.jpg",
  "t": "Meu lugar favorito pode não ser um lugar",
  "d": "Às vezes, a gente procura lugares incríveis para ser feliz, mas acaba descobrindo que alguns dos melhores momentos acontecem simplesmente porque estamos ao lado da pessoa certa."
 },
 {
  "x": 638,
  "y": 736,
  "img": "fotos/foto10.jpg",
  "t": "Três desejos que tenho para nossa história",
  "d": "Toque em cada estrela. Espero que um dia possamos voltar aqui e perceber quantos desses desejos já realizamos.",
  "estrelas": [
    "Construir nossa estabilidade financeira, ter o alicerce da nossa casa e conquistar a tranquilidade de poder realizar tudo aquilo que sonhamos juntos. Quero que a gente tenha condições de viver nossos planos e aproveitar tudo o que a vida tem para nos oferecer.",
    "Viver novas experiências ao seu lado, conhecer lugares diferentes, fazer novas viagens e descobrir coisas juntos. Quero muito que a gente faça trilhas, por exemplo, algo que ainda não tivemos a oportunidade de experimentar, mas que tenho muita vontade de viver contigo.",
  
    "Quero muito que você passe no processo da escola espírita, conquiste um salário melhor e encontre novas crianças para amar e ensinar, porque sei o quanto você é uma professora especial.\n\nQuero que nós dois continuemos estudando, conquistando nossas aprovações em concursos e crescendo profissionalmente. Que consigamos quitar nosso apartamento, conquistar nossa casa e nossos carros e, principalmente, alcançar a tranquilidade financeira para aproveitar a vida sem tantas preocupações."  ]
 }
];
const presentes=[
 {
  "x": 112,
  "y": 720,
  "w": 130,
  "h": 125,
  "img": "fotos/vale1.jpg",
  "t": "Vales que você pode resgatar",
  "d": "Guarde e cobre quando quiser.",
  "cupons": [
   "Vale um encontro escolhido por você.",
   "Vale uma noite de filmes, comida gostosa e muitos abraços.",
   "Vale um dia inteiro dedicado exclusivamente a nós dois."
  ]
 },
 {
  "x": 242,
  "y": 750,
  "w": 66,
  "h": 108,
  "img": "fotos/vale2.jpg",
  "t": "Coisas que fazem você ser você",
  "d": "Talvez você nem perceba, mas são justamente essas pequenas coisas que fazem você ser tão especial para mim.",
  "lista": [
    "Seu sorriso lindo e apaixonante.",
    "Seu jeitinho meigo de falar e toda a sua educação.",
    "O jeito que você me olha, uma das coisas que eu mais amo.",
    "Seu jeito tão amável e esse coração enorme que faz seus alunos te amarem tanto.",
    "Seus beijinhos a todo momento. Afinal, você é a pessoa mais beijoqueira do mundo!"
  ]
 },
 {
  "x": 308,
  "y": 692,
  "w": 104,
  "h": 162,
  "img": "fotos/presente.jpg",
  "t": "Uma última coisa antes do final...",
  "d": "Você chegou até aqui e descobriu muitas das nossas lembranças. Mas ainda existe uma parte desse presente que preparei especialmente para você. Algumas coisas são tão importantes que merecem ser descobertas no momento certo. Por isso, não vá embora ainda. Nossa história tem mais uma surpresa esperando por você.",
  "seguir": 1
 },
 {
  "x": 458,
  "y": 738,
  "w": 125,
  "h": 120,
  "img": "fotos/vale3.jpg",
  "t": "Um pouquinho de tudo que vivemos",
  "d": "Nossa retrospectiva.",
  "fotos": [
   "fotos/foto1.jpg",
   "fotos/foto2.jpg",
   "fotos/foto3.jpg",
   "fotos/gif1.gif",
   "fotos/foto5.jpg",
   "fotos/foto6.jpg",
   "fotos/foto7.jpg",
   "fotos/foto8.jpg",
   "fotos/foto9.jpg",
   "fotos/foto10.jpg"
  ]
 },
 {
  "x": 324,
  "y": 20,
  "w": 118,
  "h": 112,
  "img": "fotos/vale4.jpg",
  "t": "Ainda temos tantas histórias pela frente",
  "d": "Se tudo o que já vivemos foi tão especial, fico imaginando quantas coisas bonitas ainda estão esperando pela gente.",
  "lista": [
   "Conhecer lugares novos",
   "Tirar muitas outras fotografias",
   "Criar novas tradições",
   "Comemorar outras datas especiais",
   "Viver momentos simples e inesquecíveis"
  ]
 }
];
/* ==================================== */

const $=id=>document.getElementById(id);
const world=$('world'),stage=$('stage'),cam=$('cam');
let base=1,aberto=false,ultimo=null,acabou=false;
const vistos=new Set(),total=bolas.length+presentes.length;
function progresso(){$('progresso').innerHTML=`<b>${vistos.size}</b> de <b>${total}</b><br>surpresas abertas`}
progresso();

function mostrar(item){
  const f=$('m-foto');f.textContent='';
  const im=new Image();im.alt=item.t;
  im.onerror=()=>im.isConnected&&(f.textContent='📷 coloque a foto em '+item.img);
  im.src=item.img;f.appendChild(im);
  $('m-title').textContent=item.t;$('m-text').textContent=item.d;
  extras(item);
  $('modal').classList.add('show');
}
function abrir(item,el){
  if(aberto)return;aberto=true;ultimo={item,el};
  const presente=el.classList.contains('gift'),r=el.getBoundingClientRect(),cx=r.x+r.width/2,cy=r.y+r.height/2;
  if(presente){somPresente();el.classList.add('treme');setTimeout(()=>el.classList.remove('treme'),800)}
  else somBolinha(bolas.indexOf(item));
  explodir(cx,cy,presente?60:22,presente?['■','▲','●','✦']:['✦','✨','❤']);
  if(navigator.vibrate)navigator.vibrate(presente?[40,40,80]:30);
  vistos.add(item.t);salvar();progresso();
  /* a câmera aproxima tudo junto: fundo, árvore e enfeites */
  const s=presente?2.6:3.2;
  document.body.classList.add('zoom');
  cam.style.transform=`translate(${innerWidth/2-s*cx}px,${innerHeight/2-s*cy}px) scale(${s})`;
  setTimeout(()=>mostrar(item),1050);
}
function revelar(){
  if(!ultimo||!ultimo.el.classList.contains('ball'))return;
  const {item,el}=ultimo,im=new Image();
  im.onload=()=>{el.style.backgroundImage=`url("${item.img}")`;el.classList.add('revelada')};
  im.src=item.img;
}
function fechar(){
  abaixar(false);
  $('m-extra').textContent='';
  somVoltar();revelar();ultimo=null;
  $('modal').classList.remove('show');
  setTimeout(()=>{cam.style.transform='';document.body.classList.remove('zoom')},250);
  setTimeout(()=>{
    aberto=false;
    progresso();
  },1400);
}
$('voltar').onclick=fechar;
$('modal').onclick=e=>{if(e.target.id==='modal')fechar()};

function criar(item,classe,x,y){
  const b=document.createElement('button');b.className='spot '+classe;
  b.style.left=x+'px';b.style.top=y+'px';b.setAttribute('aria-label',item.t);
  b.onclick=()=>abrir(item,b);world.appendChild(b);return b;
}
presentes.forEach(p=>{const e=criar(p,'gift',p.x,p.y);e.style.width=p.w+'px';e.style.height=p.h+'px'});
bolas.forEach(b=>criar(b,'ball',b.x,b.y));
[[375,190],[340,255],[420,285],[300,300],[370,365],[260,420],[420,420],[300,450],[470,500],[240,490],[380,515],[180,600],[300,600],[420,575],[520,625],[250,665],[390,650],[560,680]]
.forEach(([x,y],i)=>{const l=document.createElement('i');l.className='luz';l.style.cssText=`left:${x}px;top:${y}px;animation-delay:${-i*.43}s`;world.appendChild(l)});

/* ---- contador ---- */
function contar(){
  const ini=new Date(INICIO),agora=new Date();
  const soma=n=>{const d=new Date(ini);d.setMonth(d.getMonth()+n);return d};
  let meses=(agora.getFullYear()-ini.getFullYear())*12+agora.getMonth()-ini.getMonth();
  if(soma(meses)>agora)meses--;
  const dias=Math.floor((agora-soma(meses))/86400000),a=Math.floor(meses/12),m=meses%12;
  $('tempo').innerHTML=[[a,a===1?'ano':'anos'],[m,m===1?'mês':'meses'],[dias,dias===1?'dia':'dias']].map(([n,r])=>`<div><b>${n}</b><span>${r}</span></div>`).join('');
  const natais=agora.getFullYear()-ini.getFullYear()+(agora.getMonth()===11?1:0);
  document.querySelector('h2').textContent=`Nosso ${natais}º Natal juntos`;
  $('natais').textContent='Juntos desde 12 de maio de 2022';
}
contar();setInterval(contar,60000);

/* ---- paisagem de inverno: céu, lua, floresta, cabanas e campo de neve ---- */
function paisagem(){
  const c=$('cena'),W=innerWidth,H=innerHeight,q=Math.min((devicePixelRatio||1)*2,3);
  c.width=W*q;c.height=H*q;const x=c.getContext('2d');x.scale(q,q);
  const r=stage.getBoundingClientRect(),chao=r.top+r.height/2+415*base,k=Math.max(base*1.25,.55),hz=chao-105*k;
  let sm=23;const az=()=>(sm=sm*16807%2147483647)/2147483647;
  const grad=(y1,y2,cores)=>{const g=x.createLinearGradient(0,y1,0,y2);cores.forEach((cor,i)=>g.addColorStop(i/(cores.length-1),cor));return g};
  const bola=(a,b,rd,cor)=>{x.fillStyle=cor;x.beginPath();x.arc(a,b,rd,0,7);x.fill()};
  const forma=(cor,p)=>{x.fillStyle=cor;x.beginPath();p.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.closePath();x.fill()};
  const nuvem=(a,b,rd,rgb,al)=>{const g=x.createRadialGradient(a,b,0,a,b,rd);g.addColorStop(0,`rgba(${rgb},${al})`);g.addColorStop(1,`rgba(${rgb},0)`);x.fillStyle=g;x.fillRect(a-rd,b-rd,rd*2,rd*2)};
  /* céu em aquarela */
  x.fillStyle=grad(0,chao,['#a9bbdc','#d5d9ec','#efe6ee','#fbf1e8']);x.fillRect(0,0,W,H);
  for(let i=0;i<60;i++)nuvem(az()*W,az()*hz*.85,(40+az()*120)*k,['255,255,255','196,188,222','250,226,226'][i%3],.16+az()*.2);
  for(let i=0;i<90;i++)bola(az()*W,az()*hz*.6,az()*1.3+.4,'rgba(255,255,255,.85)');
  const lx=W*(W<H?.86:.18),ly=Math.max(W<H?190:H*.24,80);
  nuvem(lx,ly,90*k,'255,250,225',.8);bola(lx,ly,28*k,'#fffbea');
  [[-9,-6,6],[8,4,8],[-3,11,4]].forEach(([a,b,rd])=>bola(lx+a*k,ly+b*k,rd*k,'rgba(225,218,200,.45)'));
  /* floresta distante, bem clarinha */
  [['#c9d0e6',105,26],['#b4c2da',62,6]].forEach(([cor,alt,sobe])=>{
    for(let a=-10;a<W+20;a+=(11+az()*14)*k){const t=(alt*.45+az()*alt*.65)*k,y=hz-sobe*k+az()*14*k;forma(cor,[[a-t*.2,y+10*k],[a,y-t],[a+t*.2,y+10*k]])}
  });
  /* campo de neve em camadas */
  const campo=(y,amp,cores,fase)=>{const p=[[0,H]];for(let a=0;a<=W+20;a+=20)p.push([a,y+Math.sin(a/(190*k)+fase)*amp+Math.sin(a/(67*k))*amp*.3]);p.push([W,H]);forma(grad(y-amp,H,cores),p)};
  campo(hz,9*k,['#ffffff','#e6ebf7'],1);
  /* pinheiro nevado */
  const pinheiro=(a,b,alt)=>{
    nuvem(a,b,alt*.3,'130,150,190',.3);
    x.fillStyle='#8a6a5c';x.fillRect(a-alt*.025,b-alt*.16,alt*.05,alt*.17);
    for(let i=0;i<6;i++){const y=b-alt*.12-i*alt*.135,w=alt*(.27-i*.036),t=alt*.23;
      const galho=(cor,dy,e,p)=>{x.fillStyle=cor;x.beginPath();x.moveTo(a,y-t+dy);x.quadraticCurveTo(a+w*e*.35,y-t*p+dy,a+w*e,y+dy);
        for(let j=3;j>=-3;j--)x.lineTo(a+w*e*j/3.5,y+dy-(j%2?t*.14:0));x.quadraticCurveTo(a-w*e*.35,y-t*p+dy,a,y-t+dy);x.fill()};
      galho(i%2?'#5f8a80':'#537d76',0,1,.35);galho('rgba(255,255,255,.93)',-t*.04,.7,.55);galho(i%2?'#6f988c':'#628b82',t*.13,.55,.5);}
  };
  /* cabana de madeira */
  const cabana=(a,b,s)=>{
    nuvem(a,b,70*s,'255,200,110',.35);
    x.fillStyle='#8d5b47';x.fillRect(a+20*s,b-78*s,10*s,30*s);
    x.fillStyle='#a9715a';x.fillRect(a-38*s,b-40*s,76*s,40*s);
    x.strokeStyle='rgba(80,45,35,.35)';x.lineWidth=1;for(let y=8;y<40;y+=8){x.beginPath();x.moveTo(a-38*s,b-y*s);x.lineTo(a+38*s,b-y*s);x.stroke()}
    forma('#8d5b47',[[a-38*s,b-40*s],[a,b-70*s],[a+38*s,b-40*s]]);
    forma('#fff',[[a-50*s,b-35*s],[a,b-78*s],[a+50*s,b-35*s],[a+40*s,b-33*s],[a,b-65*s],[a-40*s,b-33*s]]);
    [-28,12].forEach(j=>{x.fillStyle='#ffd978';x.fillRect(a+j*s,b-30*s,16*s,16*s);x.fillStyle='#9a6a45';x.fillRect(a+(j+7)*s,b-30*s,2*s,16*s);x.fillRect(a+j*s,b-23*s,16*s,2*s)});
    x.fillStyle='#6d4335';x.fillRect(a-7*s,b-26*s,14*s,26*s);
    x.strokeStyle='#4f7a5a';x.lineWidth=3*s;x.beginPath();x.arc(a,b-19*s,4*s,0,7);x.stroke();
    nuvem(a+28*s,b-92*s,14*s,'255,255,255',.9);nuvem(a+36*s,b-110*s,18*s,'255,255,255',.7);
  };
  const movel=W<H;
  /* cabanas espalhadas em profundidades diferentes */
  cabana(W*(movel?.1:.79),chao-(movel?70:28)*k,k*(movel?.6:1.15));
  cabana(W*(movel?.92:.24),hz+22*k,k*.55);
  if(!movel){cabana(W*.07,hz+34*k,k*.65);cabana(W*.93,hz+16*k,k*.45)}
  /* cerquinha */
  if(!movel){x.strokeStyle='#9a7565';x.lineWidth=3*k;const x0=W*.66,y0=chao+2*k;
    for(let i=0;i<5;i++){x.beginPath();x.moveTo(x0+i*26*k,y0-i*3*k);x.lineTo(x0+i*26*k,y0-(26+i*3)*k);x.stroke()}
    [10,20].forEach(d=>{x.beginPath();x.moveTo(x0,y0-d*k);x.lineTo(x0+104*k,y0-(d+12)*k);x.stroke()})}
  /* árvores soltas, maiores nas bordas */
  (movel?[[.02,0,190],[.99,8,170],[.2,-72,62],[.8,-66,70]]
        :[[.13,-55,115],[.17,-28,80],[.3,-70,70],[.34,-58,52],[.69,-66,66],[.73,-40,120],[.87,-20,145],[.02,45,290],[.08,20,190],[.91,25,190],[.98,52,280]])
  .forEach(([a,dy,alt])=>pinheiro(W*a,chao+dy*k,alt*k));
  campo(chao+42*k,8*k,['rgba(255,255,255,.95)','#e9eefb'],4);
  for(let i=0;i<W*(H-hz)/1800;i++)bola(az()*W,hz+12*k+az()*(H-hz),az()*2+.5,i%2?'#fff':'#dbe3f4');
  nuvem(W/2,chao,330*base,'120,135,175',.25);
}
function encaixar(){
  cam.style.transition='none';cam.style.transform='';
  base=Math.min(stage.clientWidth/690,stage.clientHeight/865);
  world.style.transform=`scale(${base})`;paisagem();
  cam.offsetWidth;cam.style.transition='';
}
addEventListener('resize',()=>{if(!aberto)encaixar()});encaixar();

/* ---- sons: tudo criado na hora pelo navegador ---- */
let ac,master,musica,efeitos,eco;
const mp3=new Audio('musica.mp3');mp3.volume=.55;mp3.loop=true;
let baixo=false;
function abaixar(v){baixo=v;mp3.volume=v?.08:.55;if(ac)musica.gain.value=v?.08:.55}
const freq=m=>440*Math.pow(2,(m-69)/12);
function iniciarSom(){
  ac=new (window.AudioContext||window.webkitAudioContext)();
  master=ac.createGain();master.connect(ac.createDynamicsCompressor()).connect(ac.destination);
  /* master -> compressor -> saída */
  musica=ac.createGain();musica.gain.value=.55;musica.connect(master);
  efeitos=ac.createGain();efeitos.connect(master);
  eco=ac.createGain();const atraso=ac.createDelay(),volta=ac.createGain(),filtro=ac.createBiquadFilter(),saida=ac.createGain();
  atraso.delayTime.value=.29;volta.gain.value=.38;filtro.frequency.value=2600;saida.gain.value=.35;
  eco.connect(atraso).connect(filtro).connect(volta).connect(atraso);filtro.connect(saida).connect(master);
}
function tom(f,t,dur,vol,{tipo='sine',ate,ataque=.008,dest=efeitos,comEco=true}={}){
  const o=ac.createOscillator(),a=ac.createGain();o.type=tipo;o.frequency.setValueAtTime(f,t);
  if(ate)o.frequency.exponentialRampToValueAtTime(ate,t+dur*.7);
  a.gain.setValueAtTime(.0001,t);a.gain.exponentialRampToValueAtTime(vol,t+ataque);a.gain.exponentialRampToValueAtTime(.0001,t+dur);
  o.connect(a).connect(dest);if(comEco)a.connect(eco);o.start(t);o.stop(t+dur+.05);
}
function caixinha(m,t,dur,vol){ /* timbre de caixinha de música */
  [[1,1],[2,.25],[4.2,.07]].forEach(([h,v])=>tom(freq(m)*h,t,dur/(h>1?h*.7:1),vol*v,{dest:musica,comEco:false}));
}
function ruido(t,dur,vol,de,para){
  const n=ac.createBuffer(1,ac.sampleRate*dur,ac.sampleRate),d=n.getChannelData(0);
  for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(Math.random()<.35?1:.2); /* granulado, tipo papel */
  const s=ac.createBufferSource(),f=ac.createBiquadFilter(),a=ac.createGain();s.buffer=n;f.type='bandpass';f.Q.value=.9;
  f.frequency.setValueAtTime(de,t);f.frequency.exponentialRampToValueAtTime(para,t+dur);
  a.gain.setValueAtTime(vol,t);a.gain.exponentialRampToValueAtTime(.001,t+dur);
  s.connect(f).connect(a).connect(efeitos);s.start(t);
}
function somBolinha(i){ /* "plim-pop" fofinho, um tom para cada bolinha */
  const t=ac.currentTime,m=[72,74,76,79,81,84,86,88][i%8];
  tom(freq(m-12),t,.18,.35,{ate:freq(m+7)});
  tom(freq(m+12),t+.11,.7,.16);tom(freq(m+19),t+.2,.8,.11);
}
function somPresente(){ /* laço, papel rasgando e "tcharam" */
  const t=ac.currentTime;
  tom(300,t,.22,.2,{tipo:'triangle',ate:900});
  ruido(t+.12,.22,.7,900,3200);ruido(t+.38,.38,.8,1400,5200);
  [72,76,79,84].forEach((m,i)=>tom(freq(m),t+.8+i*.09,.9,.17,{tipo:'triangle'}));
}
function somEstrela(){ /* varinha mágica */
  const t=ac.currentTime;
  [72,76,79,83,84,88,91,95,96,100].forEach((m,i)=>tom(freq(m),t+i*.065,1.1,.13));
  ruido(t,.9,.1,3000,9000);
}
function somVoltar(){tom(700,ac.currentTime,.2,.18,{ate:260})}

/* Noite Feliz (1818, domínio público): [nota MIDI, tempos] */
const melodia=[[67,1.5],[69,.5],[67,1],[64,3],[67,1.5],[69,.5],[67,1],[64,3],[74,2],[74,1],[71,3],[72,2],[72,1],[67,3],
[69,2],[69,1],[72,1.5],[71,.5],[69,1],[67,1.5],[69,.5],[67,1],[64,3],[69,2],[69,1],[72,1.5],[71,.5],[69,1],[67,1.5],[69,.5],[67,1],[64,3],
[74,2],[74,1],[77,1.5],[74,.5],[71,1],[72,3],[76,3],[72,1],[67,1],[64,1],[67,1.5],[65,.5],[62,1],[60,6]];
const C=[48,55,64],G=[43,53,59],F=[41,57,60];
const acordes=[C,C,C,C,G,G,C,C,F,F,C,C,F,F,C,C,G,G,C,C,C,G,C,C];
function tocarMusica(){
  const t0=ac.currentTime+.15,tempo=.48;let t=t0;
  melodia.forEach(([m,d])=>{caixinha(m+12,t,d*tempo+1,.16);t+=d*tempo});
  acordes.forEach((ac_,i)=>ac_.forEach((m,j)=>{
    tom(freq(m),t0+i*3*tempo,3.3*tempo,.035,{ataque:.35,dest:musica,comEco:false});
    caixinha(m+12,t0+(i*3+j)*tempo,1.1,.045);
  }));
  fimMusica=setTimeout(tocarMusica,(t-ac.currentTime+1)*1000); /* repete sempre */
}
let tocando=false,fimMusica;
function botao(){$('som').textContent=tocando?'⏸️ Pausar música':'🎵 Tocar música'}
function comecarMusica(espera=0){
  tocando=true;botao();musica.disconnect();musica=ac.createGain();musica.gain.value=baixo?.08:.55;musica.connect(master);
  fimMusica=setTimeout(()=>{mp3.play().catch(tocarMusica)},espera);
}
function pararMusica(){tocando=false;clearTimeout(fimMusica);mp3.pause();musica.disconnect();botao()}
$('entrar').onclick=()=>{
  iniciarSom();somEstrela();explodir(innerWidth/2,innerHeight*.65,90);
  comecarMusica(1200);
  $('intro').style.opacity=0;$('intro').style.pointerEvents='none';
  setTimeout(()=>$('intro').style.display='none',1000);
};
$('som').onclick=()=>tocando?pararMusica():comecarMusica();


/* ---- brilhos e confete ---- */
const fx=$('fx'),x2=fx.getContext('2d');let parts=[];
function explodir(x,y,n,formas=['✦','✨','❤','★']){
  for(let i=0;i<n;i++){const a=Math.random()*6.28,v=Math.random()*6+1;
    parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-3,vida:1,tam:Math.random()*14+9,
      cor:['#ffdc8a','#ff5d8f','#7ee0b5','#8ec5ff','#fff'][i%5],f:formas[i%formas.length]})}
}
function brilhos(){
  if(fx.width!==innerWidth||fx.height!==innerHeight){fx.width=innerWidth;fx.height=innerHeight}
  x2.clearRect(0,0,fx.width,fx.height);
  parts=parts.filter(p=>p.vida>0);
  parts.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.12;p.vida-=.012;x2.globalAlpha=Math.max(p.vida,0);x2.fillStyle=p.cor;x2.font=p.tam+'px serif';x2.fillText(p.f,p.x,p.y)});
  requestAnimationFrame(brilhos);
}
requestAnimationFrame(brilhos);


/* a árvore da capa no celular é a mesma da imagem */
$('arvore').decode().then(()=>{const m=$('mini');m.width=1117;m.height=1297;m.getContext('2d').drawImage($('arvore'),0,0,1117,1297)});

/* ---- neve caindo ---- */
const neve=document.createElement('canvas');neve.style.cssText='position:fixed;inset:0;z-index:3;pointer-events:none';document.body.appendChild(neve);
const n=neve.getContext('2d'),flocos=Array.from({length:70},()=>({x:Math.random(),y:Math.random(),r:Math.random()*2.4+.8,v:Math.random()*.0009+.0003}));
(function cai(t=0){
  if(neve.width!==innerWidth||neve.height!==innerHeight){neve.width=innerWidth;neve.height=innerHeight}
  n.clearRect(0,0,neve.width,neve.height);n.fillStyle='rgba(255,255,255,.95)';n.shadowColor='rgba(150,125,90,.45)';n.shadowBlur=4;
  flocos.forEach(f=>{f.y=(f.y+f.v)%1;n.beginPath();n.arc(f.x*neve.width+Math.sin(t/900+f.r*9)*12,f.y*neve.height,f.r,0,7);n.fill()});
  requestAnimationFrame(cai);
})();

/* ============ ETAPAS NOVAS ============ */
const AUDIO='audio/mensagem-ronan.mp3';
const ENVELOPES=[
['Um sonho','Construir nossa estabilidade financeira, ter nosso cantinho e conquistar tudo aquilo que sonhamos. Quero que nossa casa seja nosso alicerce e que nunca nos faltem motivos para comemorar cada conquista. ❤️'],
['Um lugar','Quero conhecer muitos lugares com você, fazer novas viagens, descobrir novos cenários e até realizar aquela vontade de fazer trilhas juntos. Ainda temos muitos destinos e aventuras pela frente!'],
['Uma tradição','Nossa famosa pizzazinha de baiana apimentada com borda de chocolate! 😂❤️ Uma das melhores descobertas que fizemos juntos e uma tradição que faço questão de manter por muitos e muitos anos.']
];
const CARTA=`Lívia,

Se eu pudesse colocar em uma caixa tudo o que vivemos, provavelmente ela não seria grande o suficiente.

Porque existem coisas que não cabem em fotografias, vídeos ou palavras.

Existem momentos que ficaram guardados em mim, detalhes que talvez você nem lembre, mas que continuam tendo um significado enorme. Desde nossas primeiras experiências, nossos passeios, nossas viagens, nossas conversas intermináveis e até nossas pequenas tradições, tudo isso faz parte de uma história que tenho muito orgulho de construir com você.

Este presente foi uma tentativa de reunir um pouquinho de tudo isso.

Cada detalhe foi pensado para fazer você sorrir, lembrar, sentir e perceber o quanto nossa história é importante para mim.

Mas existe uma coisa que eu gostaria de deixar clara: o melhor presente não está nesta tela.

Está em tudo o que ainda podemos viver.

Nos sonhos que queremos realizar, na estabilidade que queremos conquistar, no nosso lar que construímos juntos, nas próximas fotografias que vamos tirar, nas viagens que ainda faremos, nas trilhas que ainda vamos conhecer e nas conversas intermináveis. Está também nos dias comuns, na nossa rotina e em todos aqueles pequenos momentos que, de alguma forma, acabam se tornando especiais quando estamos juntos.

Eu quero continuar descobrindo coisas novas com você, acompanhando suas conquistas, realizando nossos planos e construindo uma vida da qual possamos nos orgulhar. Não sei quantas histórias ainda temos para escrever, mas espero que sejam muitas!

Eu não queria apenas te desejar um Feliz Natal.

Queria te lembrar que, entre tantas coisas boas que a vida poderia me proporcionar, conhecer você foi uma das mais bonitas.

Obrigado por fazer parte da minha vida e por me permitir fazer parte da sua.

Que este seja mais um Natal da nossa história.

E que ainda existam muitos outros para comemorarmos juntos.

Com todo o meu carinho,

Ronan. ❤️`;
const CHAVE='natal-livia';
let prog={v:[],env:[],ouviu:false,cupons:[],fim:false};
try{Object.assign(prog,JSON.parse(localStorage.getItem(CHAVE)))}catch(e){}
prog.v.forEach(t=>vistos.add(t));
function salvar(){prog.v=[...vistos];try{localStorage.setItem(CHAVE,JSON.stringify(prog))}catch(e){}}
function el(tag,cls,txt,pai){const e=document.createElement(tag);e.className=cls;e.innerHTML=txt;pai.appendChild(e);return e}
function extras(it){
  const x=$('m-extra');x.textContent='';
  if(it.video){const v=el('video','','',x);v.src=it.video;v.controls=v.playsInline=true;v.onerror=()=>v.remove();v.onplay=()=>abaixar(true);v.onpause=v.onended=()=>abaixar(false)}
  if(it.fotos){let i=0;const nav=el('div','','',x),f=$('m-foto');
    const ver=d=>{i=(i+d+it.fotos.length)%it.fotos.length;f.textContent='';const im=new Image();im.alt=it.t;im.onerror=()=>im.isConnected&&(f.textContent='📷 coloque a foto em '+it.fotos[i]);im.src=it.fotos[i];f.appendChild(im);n.textContent=(i+1)+' / '+it.fotos.length};
    el('button','mini','Anterior',nav).onclick=()=>ver(-1);const n=el('span','','',nav);el('button','mini','Próxima',nav).onclick=()=>ver(1);ver(0)}
  (it.lista||[]).forEach((t,i)=>el('p','item',t,x).style.animationDelay=(1+i*.6)+'s');
  (it.estrelas||[]).forEach(t=>{const b=el('button','item','⭐',x);b.onclick=()=>b.innerHTML='⭐ '+t});
  (it.cupons||[]).forEach((t,i)=>{const d=el('div','item',t+'<br>',x),b=el('button','mini','',d),up=()=>{const r=prog.cupons.includes(i);b.textContent=r?'Resgatado ✓':'RESGATAR MEU PRESENTE';b.disabled=r;d.style.background=r?'#f6e7bd':''};b.onclick=()=>{prog.cupons.push(i);salvar();up()};up()});
  if(it.seguir)el('button','botao','CONTINUAR DESCOBRINDO ❤️',x).onclick=()=>{fechar();setTimeout(()=>vistos.size===total&&capsula(),1500)};
}
const etapa=el('div','','',document.body);etapa.id='etapa';
function tela(html){etapa.innerHTML='<div>'+html+'<br><button class="mini">Voltar à árvore</button></div>';etapa.classList.add('on');etapa.scrollTop=0;neve.style.zIndex=9;const d=etapa.firstChild;d.lastChild.onclick=sair;return d}
function sair(){abaixar(false);etapa.classList.remove('on');etapa.innerHTML='';neve.style.zIndex=3;progresso()}
function botaoEm(d,t,fn){const b=el('button','botao',t,d);d.insertBefore(b,d.querySelector(':scope>.mini').previousSibling);b.onclick=fn;return b}
function capsula(){
  const d=tela('<h3>Ainda temos tantos Natais pela frente...</h3><p>Até agora, você viu um pouquinho de tudo o que já vivemos. Mas existe uma coisa que eu acho ainda mais bonita do que lembrar do passado: pensar em tudo o que ainda podemos construir. Por isso, preparei três pequenos envelopes.</p><div></div><div></div><div></div>');
  const [ev,carta,fim]=d.querySelectorAll(':scope>div');
  const checar=()=>{if(prog.env.length===3&&!fim.textContent){el('p','','Se algum dia a gente voltar aqui, espero que existam tantas histórias novas que precisaremos criar outra árvore para guardar todas elas.',fim);el('button','botao','DESCOBRIR O PRÓXIMO SEGREDO',fim).onclick=voz}};
  ENVELOPES.forEach(([t,txt],i)=>{const b=el('button','env','✉️<small>'+t+'</small>',ev);b.onclick=()=>{somPresente();carta.innerHTML='<div class="papel"><h3>'+t+'</h3><p>'+txt+'</p></div>';if(!prog.env.includes(i)){prog.env.push(i);salvar()}checar()}});checar();
}
function voz(){
  const d=tela('<p>Antes de abrir seu último presente, existe uma coisa que eu gostaria que você escutasse.</p><div><button class="env" style="font-size:6rem">💌<small>Abrir</small></button></div>');
  const c=d.querySelector('div');
  c.firstChild.onclick=()=>{somEstrela();
    c.innerHTML='<div class="papel"><p>Essa parte eu preferi não escrever. Queria que você pudesse ouvir diretamente de mim. Então, preparei uma pequena mensagem com a minha voz, especialmente para você.</p><button class="botao">OUVIR UMA MENSAGEM MINHA ❤️</button><audio controls preload="metadata" hidden></audio><p></p></div>';
    const [b,a,p]=c.querySelectorAll('button,audio,.papel>p:last-child');
    const liberar=()=>{p.innerHTML='Espero que você tenha gostado de ouvir isso diretamente de mim.<br><br>Mas ainda falta a última parte do seu presente...<br>';el('button','botao','ABRIR MEU ÚLTIMO PRESENTE 🎁',p).onclick=()=>{a.pause();final()}};
    a.src=AUDIO;a.onerror=()=>p.textContent='Coloque a gravação em '+AUDIO;
    b.onclick=()=>{a.hidden=false;b.hidden=true;a.play().catch(()=>{})};
    a.onplay=()=>abaixar(true);
    a.onpause=()=>abaixar(false);
    a.onended=()=>{prog.ouviu=true;salvar();explodir(innerWidth/2,innerHeight/2,70,['❤','★']);liberar();abaixar(false)};
    if(prog.ouviu)liberar();
    new MutationObserver((_,o)=>{if(!a.isConnected){a.pause();o.disconnect()}}).observe(etapa,{childList:true,subtree:true});
  };
}
const liberado=()=>vistos.size===total&&prog.env.length===3&&prog.ouviu;
function final(){
  if(!liberado())return capsula();
  if(!tocando)comecarMusica();
  const d=tela('<h3>Você chegou ao último presente...</h3><div id="caixa"></div><p>Mas talvez este seja o mais especial de todos.</p><button class="botao">ABRIR MEU PRESENTE ❤️</button>');
  const b=d.querySelector('.botao');
  b.onclick=()=>{b.hidden=true;$('caixa').classList.add('abre');somPresente();
    setTimeout(()=>{if(!$('caixa'))return;somEstrela();explodir(innerWidth/2,innerHeight/2,130,['✦','❤']);prog.fim=true;salvar();acender();
      const c=tela('<div class="papel"><h3>Para a pessoa que eu quero encontrar em todos os meus Natais.</h3><video src="fotos/final.mp4" controls autoplay playsinline style="max-width:100%;max-height:60vh" onplay="abaixar(true)" onpause="abaixar(false)" onended="abaixar(false)" onerror="this.remove()"></video><p style="white-space:pre-line">'+CARTA+'</p></div><p><b>FIM DOS PRESENTES. MAS NUNCA DA NOSSA HISTÓRIA.</b></p><button class="botao">PARA FINALIZAR COM CHAVE DE OURO ✨</button>');
      c.querySelector('.botao').onclick=ventinho},2600)};
}
function recomecar(){
  vistos.clear();Object.assign(prog,{v:[],env:[],ouviu:false,cupons:[],fim:false});
  world.querySelectorAll('.ball').forEach(b=>{b.classList.remove('revelada','acesa');b.style.backgroundImage=''});
  salvar();progresso();
}
function ventinho(){
  const d=tela('<h3>Lembra que eu falei que ia te dar um presente útil?</h3><p>Útil. Muito útil. Útil mesmo.</p><button class="botao">VER O PRESENTE ÚTIL 🎁</button>');
  const b=d.querySelector('.botao');
  b.onclick=()=>{somEstrela();
    const c=tela('<h3>Já que eu não posso trazer o inverno pra você...</h3><div id="vent"><i></i></div><h3>...pelo menos eu levo um ventinho. 💨</h3><button class="botao">VOLTAR PARA NOSSA ÁRVORE</button>');
    c.querySelector('.botao').onclick=sair;explodir(innerWidth/2,innerHeight/2,80,['💨','❄','❤'])};
}
function acender(){world.querySelectorAll('.ball').forEach(b=>b.classList.add('acesa'))}
progresso=function(){
  const p=$('progresso');p.innerHTML=`<b>${vistos.size}</b> de <b>${total}</b><br>surpresas abertas`;
  if(vistos.size===total)el('button','botao',liberado()?'Último presente 🎁':'Próxima etapa',p).onclick=liberado()?final:capsula;
  const falta=total-vistos.size;
  if(falta&&falta<=5)el('button','mini','Mostrar o que falta',p).onclick=()=>[...bolas,...presentes].filter(i=>!vistos.has(i.t)).forEach(i=>{const e=world.querySelector(`[aria-label="${i.t}"]`);e.classList.add('falta');setTimeout(()=>e.classList.remove('falta'),5000)});
  if(vistos.size){const r=el('button','mini','Recomeçar',p);let certeza=false;r.onclick=()=>{
    if(!certeza){certeza=true;r.textContent='Toque de novo para apagar tudo';setTimeout(()=>{certeza=false;r.textContent='Recomeçar'},4000);return}
    recomecar()}}
};
[...bolas,...presentes].forEach(i=>{if(!vistos.has(i.t))return;const b=world.querySelector(`[aria-label="${i.t}"]`);if(b.classList.contains('ball')){ultimo={item:i,el:b};revelar();ultimo=null}});
if(prog.fim)acender();
progresso();


// ajusta a janela à foto, sem barra de rolagem
document.getElementById('m-foto').addEventListener('load', e => {
  const img = e.target, card = img.closest('.card');
  const formato = img.naturalWidth / img.naturalHeight;
  let altura = 65;
  const ajustar = () => {
    img.style.maxHeight = altura + 'vh';
    card.style.width = `min(100%, max(460px, calc(${formato * altura}vh + 48px)))`;
  };
  ajustar();
  while (card.scrollHeight > card.clientHeight && altura > 20) {
    altura -= 3;
    ajustar();
  }
}, true);