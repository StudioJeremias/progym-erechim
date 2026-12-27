(()=>{
const ZAP="5554991065984",IG="https://www.instagram.com/progymerechim/";
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const PARADO=matchMedia("(prefers-reduced-motion: reduce)").matches,D=window.PROGYM;

/* WhatsApp da unidade Campos Sales (link da bio do Instagram); sem número, os botões levam ao Instagram */
const zap=(el,msg)=>{el.href=ZAP?`https://wa.me/${ZAP}?text=${encodeURIComponent(msg)}`:IG;el.target="_blank";el.rel="noopener"};
$$("[data-wa]").forEach(a=>zap(a,a.dataset.msg));
$("[data-ano]").textContent=new Date().getFullYear();

/* abertura: o triângulo do meio, as três peças travando e o nome; tocar na logo repete */
const lg=$(".lg");
const ritmo=()=>{lg.classList.remove("entra");lg.classList.add("ritmo")};
let tAb=PARADO?(ritmo(),0):setTimeout(ritmo,3300);
lg.addEventListener("click",()=>{if(PARADO)return;clearTimeout(tAb);lg.classList.remove("ritmo","entra");void lg.offsetWidth;lg.classList.add("entra");tAb=setTimeout(ritmo,3300)});

/* barra: a logo pequena aparece depois da grande; no celular, menu em tela cheia */
const nav=$(".nav"),ham=$(".ham"),menu=$("#menu"),sb=$(".sb");
const barra=()=>nav.classList.toggle("cheia",sb.getBoundingClientRect().bottom<70||!menu.hidden);
addEventListener("scroll",barra,{passive:true});barra();
const abre=v=>{menu.hidden=!v;ham.setAttribute("aria-expanded",v);ham.setAttribute("aria-label",v?"Fechar menu":"Abrir menu");document.body.style.overflow=v?"hidden":"";barra()};
ham.addEventListener("click",()=>abre(menu.hidden));
$$("a",menu).forEach(a=>a.addEventListener("click",()=>abre(false)));
addEventListener("keydown",e=>{if(e.key=="Escape"&&!menu.hidden){abre(false);ham.focus()}});
addEventListener("resize",()=>{if(innerWidth>900&&!menu.hidden)abre(false)});

/* entradas: cada seção uma vez só */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("v");io.unobserve(e.target)}}),{threshold:.16,rootMargin:"0px 0px -6% 0px"});
$$("[data-v]").forEach(el=>PARADO?el.classList.add("v"):io.observe(el));

/* horário do Google, no fuso de Erechim. ?quando=2027-01-11T10:20 simula outra hora */
const H={0:[[14.5,17]],1:[[6,24]],2:[[6,24]],3:[[6,24]],4:[[6,24]],5:[[6,22]],6:[[8,12],[13.5,17]]};
const NOME=["domingo","segunda","terça","quarta","quinta","sexta","sábado"];
function agora(){const q=new URLSearchParams(location.search).get("quando");
 if(q){const[d,t="12:00"]=q.split("T"),[Y,M,Dd]=d.split("-").map(Number),[h,m]=t.split(":").map(Number);return{dia:new Date(Date.UTC(Y,M-1,Dd)).getUTCDay(),h:h+m/60}}
 const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Sao_Paulo",weekday:"short",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value]));
 return{dia:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday),h:+p.hour+ +p.minute/60}}
const hh=h=>{const m=Math.round((h%1)*60);return Math.floor(h)+"h"+(m?String(m).padStart(2,"0"):"")};
const faixaH=([a,b])=>b==24?`${hh(a)} à meia-noite`:`${hh(a)} às ${hh(b)}`;
function status(){const{dia,h}=agora(),el=$("[data-status]"),hoje=H[dia];
 const aberto=hoje.find(([a,b])=>h>=a&&h<b);let txt;
 if(aberto)txt=aberto[1]==24?"Aberta, até a meia-noite":`Aberta, até as ${hh(aberto[1])}`;
 else{const resto=hoje.find(([a])=>a>h);
  if(resto)txt=`Fechada, abre às ${hh(resto[0])}`;
  else for(let i=1;i<=7;i++){const d=(dia+i)%7;if(H[d].length){txt=`Fechada, abre ${i==1?"amanhã":NOME[d]} às ${hh(H[d][0][0])}`;break}}}
 el.innerHTML=`<span class="bola" aria-hidden="true"></span>${txt}`;el.classList.toggle("aberto",!!aberto);
 $$(".dia").forEach(r=>{const d=+r.dataset.d,fx=H[d];r.classList.toggle("hoje",d==dia);
  $("[data-t]",r).innerHTML=fx.map(([a,b],k)=>`<i style="left:${(a-6)/18*100}%;width:${(b-a)/18*100}%;--k:${d*2+k}"></i>`).join("")+(d==dia&&h>=6&&h<=24?`<b style="left:${(h-6)/18*100}%"></b>`:"");
  $("[data-h]",r).textContent=fx.map(faixaH).join(" e ")})}
status();setInterval(status,60000);

})();
