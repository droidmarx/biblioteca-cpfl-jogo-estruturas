// Desenhos SVG e dados do jogo — Biblioteca CPFL (gerado a partir da versão HTML, mesmo visual)
// @ts-nocheck
export const esc=(s="")=>s.toString().replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
export function cidadeSVG(modo){ // modo: acende | apaga | pisca | casa-acende | casa-apaga
  let janelas="";const predios=[[8,255,86,165],[102,225,68,195],[178,272,92,148],[628,240,66,180],[702,272,90,148],[272,292,56,128]];
  predios.forEach(([x,y,w,h],pi)=>{janelas+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#0b1226"/>`;
    for(let r=0;r<Math.floor(h/30);r++)for(let c=0;c<Math.floor(w/22);c++){
      const d=((pi*7+r*3+c*5)%9)*0.16;
      const cls=modo==="apaga"?"janela apaga":modo==="pisca"?"janela pisca":"janela acende";
      janelas+=`<rect class="${cls}" style="animation-delay:${(2.6+d).toFixed(2)}s" x="${x+8+c*22}" y="${y+12+r*30}" width="11" height="15" rx="2"/>`;}});
  const lamp=(x,y,d)=>`<g class="lampada ${modo==="apaga"?"apaga":"acende"}" style="animation-delay:${2.6+d}s"><circle cx="${x}" cy="${y}" r="30" fill="#facc15" opacity=".16"/><circle cx="${x}" cy="${y}" r="7" fill="#fde047"/></g><rect x="${x-3}" y="${y}" width="6" height="${420-y}" fill="#334155"/>`;
  return janelas+lamp(70,322,0)+lamp(728,314,.35);}
export function tecnicoSVG(x,y,escala=1,pose="vara"){return `<g transform="translate(${x} ${y}) scale(${escala})">
  <path d="M-14 78 L-28 150 M14 78 L30 150" stroke="#1e3a8a" stroke-width="17" stroke-linecap="round"/>
  <path d="M-42 154 h32 M18 154 h34" stroke="#111827" stroke-width="10" stroke-linecap="round"/>
  <path d="M-28 0 h56 l7 84 h-70 Z" fill="#f97316"/><path d="M-29 28 h62 M-31 56 h66" stroke="#fde047" stroke-width="8"/>
  <circle cx="0" cy="-30" r="24" fill="#f2c29b"/><path d="M-28 -34 a28 28 0 0 1 56 0 Z" fill="#facc15"/>
  <rect x="-34" y="-38" width="68" height="9" rx="4" fill="#eab308"/>
  ${pose==="vara"?`<path d="M-12 14 L44 48" stroke="#f97316" stroke-width="16" stroke-linecap="round"/><circle cx="48" cy="50" r="10" fill="#fef3c7"/>`:
    pose==="cima"?`<path d="M12 10 L52 -34" stroke="#f97316" stroke-width="16" stroke-linecap="round"/><circle cx="55" cy="-38" r="10" fill="#fef3c7"/>`:
    `<path d="M14 12 L54 6" stroke="#f97316" stroke-width="16" stroke-linecap="round"/><circle cx="58" cy="6" r="10" fill="#fef3c7"/>`}
  </g>`;}
export function posteCenaSVG(extra=""){return `
  <rect x="548" y="46" width="24" height="372" fill="#94a3b8" stroke="#475569"/>
  <rect x="428" y="84" width="272" height="15" fill="#92400e" stroke="#451a03"/>
  <line x1="560" y1="150" x2="452" y2="99" stroke="#334155" stroke-width="6"/>
  <line x1="560" y1="150" x2="678" y2="99" stroke="#334155" stroke-width="6"/>
  <path d="M0 74 Q400 116 800 68" stroke="#facc15" fill="none" stroke-width="2.5"/>
  <path d="M0 98 Q400 136 800 94" stroke="#38bdf8" fill="none" stroke-width="2"/>
  <g fill="#7c2d12"><ellipse cx="478" cy="74" rx="12" ry="8"/><ellipse cx="560" cy="68" rx="12" ry="8"/><ellipse cx="642" cy="74" rx="12" ry="8"/></g>
  <g stroke="#d97706" stroke-width="10" stroke-linecap="round"><line x1="478" y1="116" x2="478" y2="188"/><line x1="543" y1="116" x2="543" y2="188"/></g>
  <g fill="#fbbf24"><circle cx="478" cy="110" r="7"/><circle cx="478" cy="194" r="7"/><circle cx="543" cy="110" r="7"/><circle cx="543" cy="194" r="7"/></g>
  ${extra}`;}
export const ESTILO_CENA=`<style>
.janela{fill:#1e293b}.janela.acende{animation:acende .45s ease forwards}.janela.apaga{fill:#fde047;animation:apaga .45s ease forwards}
.janela.pisca{animation:pisca 1.1s ease forwards}
@keyframes acende{to{fill:#fde047}}@keyframes apaga{to{fill:#1e293b}}
@keyframes pisca{0%{fill:#1e293b}35%{fill:#fef08a}55%{fill:#1e293b}80%{fill:#fde047}100%{fill:#334155}}
.lampada.acende{opacity:.12;animation:lacende .6s ease forwards}.lampada.apaga{opacity:1;animation:lapaga .6s ease forwards}
@keyframes lacende{to{opacity:1}}@keyframes lapaga{to{opacity:.12}}
.cartucho-fecha{transform-box:view-box;transform-origin:610px 203px;transform:rotate(48deg);animation:fecha 1.5s ease-in-out 1.1s forwards}
@keyframes fecha{82%{transform:rotate(-3deg)}100%{transform:rotate(0)}}
.cartucho-abre{transform-box:view-box;transform-origin:610px 203px;animation:abre 1.3s ease-in 1.2s forwards}
@keyframes abre{to{transform:rotate(52deg)}}
.cartucho-cai{transform-box:view-box;transform-origin:610px 203px;animation:cai 1s ease-in 2.4s forwards}
@keyframes cai{30%{transform:rotate(-14deg)}100%{transform:rotate(88deg) translateY(26px)}}
.vara-move{transform-box:view-box;transform-origin:448px 306px;animation:vara 1.5s ease-in-out 1.1s forwards}
@keyframes vara{82%{transform:rotate(-8deg)}100%{transform:rotate(-7deg)}}
.faisca{opacity:0;animation:faisca .6s ease-out 2.55s}@keyframes faisca{25%{opacity:1}100%{opacity:0}}
.estouro{opacity:0;transform-box:view-box;transform-origin:610px 150px;animation:estouro .9s ease-out 2.4s forwards}
@keyframes estouro{0%{opacity:0;transform:scale(.3)}30%{opacity:1}100%{opacity:0;transform:scale(2.6)}}
.brilho{animation:brilho 1.8s ease-out 2.55s forwards}@keyframes brilho{0%{opacity:0}25%{opacity:.5}100%{opacity:.15}}
.cabo-corta{animation:corta .8s ease-in 2.2s forwards}@keyframes corta{to{transform:translateY(46px) rotate(9deg);opacity:.85}}
.casa-luz{fill:#1e293b}.casa-luz.acende{animation:acende .5s ease forwards}.casa-luz.apaga{fill:#fde047;animation:apaga .5s ease forwards}
.trafo-sobe{animation:sobe 3.4s ease-in-out .6s forwards}@keyframes sobe{to{transform:translateY(-118px)}}
.feixe{opacity:0;animation:feixe 2.6s ease-in-out .8s forwards}@keyframes feixe{20%{opacity:.75}80%{opacity:.75}100%{opacity:.25}}
.lamina{transform-box:view-box;transform-origin:610px 196px;transform:rotate(46deg);animation:fecha 1.4s ease-in-out 1.1s forwards}
.arco{opacity:0;animation:faisca 1s ease-out 2.4s}
.galho-cai{transform-box:fill-box;transform-origin:0% 100%;animation:galho 1.4s ease-in 2s forwards}@keyframes galho{to{transform:rotate(58deg) translateY(76px);opacity:.9}}
.bobina{transform-box:fill-box;transform-origin:center;animation:gira 3s linear .5s forwards}@keyframes gira{to{transform:rotate(360deg)}}
.cabo-lanca{stroke-dasharray:760;stroke-dashoffset:760;animation:lanca 2.7s ease .7s forwards}@keyframes lanca{to{stroke-dashoffset:0}}
.terra-desce{stroke-dasharray:300;stroke-dashoffset:300;animation:lanca 1.9s ease 1s forwards}
.cesto-sobe{transform-box:fill-box;transform-origin:0% 100%;animation:cesto 3s ease-in-out .6s forwards}@keyframes cesto{to{transform:translateY(-96px) rotate(-5deg)}}
.peca-sobe{animation:peca 2.8s ease-in-out .7s forwards}@keyframes peca{to{transform:translateY(-132px)}}
.led{animation:led .5s steps(2) 1.6s 7}@keyframes led{50%{opacity:.15}}
.raio{opacity:0;animation:raio .9s ease-out 1.8s forwards}@keyframes raio{15%{opacity:1}45%{opacity:.25}70%{opacity:1}100%{opacity:.9}}
.nuvem{animation:nuvem 4s ease-in-out infinite alternate}@keyframes nuvem{to{transform:translateX(28px)}}
.ondas{opacity:0;transform-box:fill-box;transform-origin:center;animation:ondas 1.1s ease-out 2s 3}@keyframes ondas{30%{opacity:1}100%{opacity:0;transform:scale(1.3)}}
.display{opacity:.25;animation:display .6s ease 2.4s forwards}@keyframes display{to{opacity:1}}
.lamp-cascata{opacity:.12;animation:lacende .6s ease forwards}
.serra{transform-box:fill-box;transform-origin:0% 50%;animation:serra .28s ease-in-out 1.4s 7 alternate}@keyframes serra{to{transform:rotate(-9deg)}}
</style>`;
export function cenaBase(conteudo,rotulo){return `<svg class="intro-svg" viewBox="0 0 800 420" role="img" aria-label="${esc(rotulo)}">${ESTILO_CENA}
<circle cx="105" cy="58" r="25" fill="#e2e8f0" opacity=".9"/>
<g fill="#fff"><circle cx="190" cy="42" r="2"/><circle cx="310" cy="66" r="2"/><circle cx="706" cy="38" r="2"/><circle cx="758" cy="92" r="2"/></g>
${conteudo}<rect y="406" width="800" height="14" fill="#111827"/></svg>`;}
export const chaveFusivelCena=cls=>`<line x1="610" y1="99" x2="610" y2="120" stroke="#e2e8f0" stroke-width="4"/><circle cx="610" cy="124" r="8" fill="#fbbf24"/>
<g class="${cls}"><rect x="601" y="124" width="18" height="76" rx="8" fill="#b45309" stroke="#fbbf24" stroke-width="2"/><rect x="598" y="118" width="24" height="13" rx="4" fill="#e5e7eb"/><circle cx="610" cy="148" r="7" fill="none" stroke="#fde047" stroke-width="3"/></g>
<circle cx="610" cy="203" r="8" fill="#fbbf24"/><line x1="610" y1="203" x2="610" y2="244" stroke="#e2e8f0" stroke-width="4"/>`;
export const faiscaSVG=(x=610,y=116)=>`<g class="faisca" stroke="#fef08a" stroke-width="3" stroke-linecap="round"><path d="M${x} ${y} l-22 -18 M${x} ${y} l4 -28 M${x} ${y} l24 -16 M${x} ${y} l-30 4 M${x} ${y} l30 2"/></g><circle class="brilho" cx="${x}" cy="${y+8}" r="42" fill="#facc15" opacity="0"/>`;
export const varaSVG=`<g class="vara-move"><line x1="448" y1="306" x2="662" y2="152" stroke="#fde68a" stroke-width="8" stroke-linecap="round"/><circle cx="666" cy="149" r="10" fill="none" stroke="#e5e7eb" stroke-width="4"/></g>`;
export const casaSVG=modo=>`<g><rect x="96" y="282" width="190" height="126" fill="#1f2937"/><path d="M82 284 L191 214 L300 284 Z" fill="#7c2d12"/>
<rect class="casa-luz ${modo}" style="animation-delay:2.7s" x="126" y="312" width="42" height="42" rx="4"/><rect class="casa-luz ${modo}" style="animation-delay:2.95s" x="214" y="312" width="42" height="42" rx="4"/>
<rect x="176" y="352" width="34" height="56" fill="#451a03"/></g>`;
export const INTROS=[
{id:"fechar",legenda:"Fechando a chave fusível… ⚡ Energia restabelecida!",svg:()=>cenaBase(cidadeSVG("acende")+posteCenaSVG(chaveFusivelCena("cartucho-fecha")+faiscaSVG())+tecnicoSVG(411,254)+varaSVG,"Técnico fechando chave fusível e acendendo a cidade")},
{id:"abrir",legenda:"Abrindo a chave para manobra programada… a cidade apaga com segurança.",svg:()=>cenaBase(cidadeSVG("apaga")+posteCenaSVG(chaveFusivelCena("cartucho-abre")+faiscaSVG())+tecnicoSVG(411,254)+varaSVG,"Técnico abrindo chave e desligando as luzes da cidade")},
{id:"corte",legenda:"Corte do ramal de serviço do cliente…",svg:()=>cenaBase(cidadeSVG("acende")+casaSVG("apaga")+posteCenaSVG(`<path class="cabo-corta" d="M548 150 Q420 190 292 252" stroke="#facc15" stroke-width="4" fill="none"/>`+faiscaSVG(292,252))+`<g stroke="#cbd5e1" stroke-width="7"><line x1="318" y1="408" x2="356" y2="238"/><line x1="368" y1="408" x2="382" y2="238"/></g>`+tecnicoSVG(352,196,.82,"cima"),"Técnico cortando ramal de serviço do cliente")},
{id:"estouro",legenda:"Estourou a chave fusível ao fechar! 💥 Afastar e avaliar.",svg:()=>cenaBase(cidadeSVG("pisca")+posteCenaSVG(chaveFusivelCena("cartucho-cai")+`<circle class="estouro" cx="610" cy="150" r="58" fill="#fef08a"/><g class="estouro" stroke="#f97316" stroke-width="6" stroke-linecap="round"><path d="M610 150 l-72 -52 M610 150 l10 -84 M610 150 l76 -44 M610 150 l-88 18 M610 150 l88 12"/></g>`)+tecnicoSVG(392,254)+varaSVG,"Chave fusível estourando ao fechar")},
{id:"religacao",legenda:"Religação do cliente… a casa acende de novo! 🏠⚡",svg:()=>cenaBase(cidadeSVG("acende")+casaSVG("acende")+posteCenaSVG(`<path d="M548 150 Q420 190 292 252" stroke="#facc15" stroke-width="4" fill="none"/>`+faiscaSVG(292,252))+`<g stroke="#cbd5e1" stroke-width="7"><line x1="318" y1="408" x2="356" y2="238"/><line x1="368" y1="408" x2="382" y2="238"/></g>`+tecnicoSVG(352,196,.82,"cima"),"Técnico religando o cliente")},
{id:"trafo",legenda:"Troca de transformador com guindaste…",svg:()=>cenaBase(cidadeSVG("acende")+posteCenaSVG(`<g class="trafo-sobe"><rect x="586" y="286" width="74" height="92" rx="12" fill="#475569" stroke="#94a3b8" stroke-width="3"/><g fill="#7c2d12"><ellipse cx="604" cy="278" rx="9" ry="13"/><ellipse cx="623" cy="274" rx="9" ry="13"/><ellipse cx="642" cy="278" rx="9" ry="13"/></g><path d="M596 300 v64 M623 300 v64 M650 300 v64" stroke="#334155" stroke-width="7"/></g>`)+`<rect x="300" y="352" width="150" height="42" rx="8" fill="#f59e0b"/><circle cx="338" cy="400" r="17" fill="#111827"/><circle cx="414" cy="400" r="17" fill="#111827"/><path d="M372 352 L610 168" stroke="#fbbf24" stroke-width="13" stroke-linecap="round"/><line x1="610" y1="168" x2="623" y2="286" stroke="#e5e7eb" stroke-width="3"/>`+tecnicoSVG(486,258,.9,"aponta"),"Troca de transformador com guindaste")},
{id:"faca",legenda:"Manobra de chave faca… movimento rápido e firme!",svg:()=>cenaBase(cidadeSVG("acende")+posteCenaSVG(`<circle cx="610" cy="196" r="9" fill="#b45309"/><g class="lamina"><line x1="610" y1="196" x2="610" y2="118" stroke="#d97706" stroke-width="11" stroke-linecap="round"/><circle cx="610" cy="112" r="11" fill="none" stroke="#fde047" stroke-width="4"/></g><circle cx="610" cy="108" r="8" fill="#fbbf24"/><g class="arco" stroke="#7dd3fc" stroke-width="4" fill="none"><path d="M596 112 q14 -22 28 0 q-14 10 -28 0"/></g>`+faiscaSVG(610,108))+tecnicoSVG(411,254)+varaSVG,"Manobra de chave faca com arco")},
{id:"inspecao",legenda:"Inspeção com termovisor e GLV… ponto quente localizado! 🔍",svg:()=>cenaBase(cidadeSVG("acende")+posteCenaSVG(chaveFusivelCena("")+`<circle cx="610" cy="150" r="26" fill="#ef4444" opacity=".55"/><circle cx="610" cy="150" r="12" fill="#f97316"/>`)+`<path class="feixe" d="M452 286 L586 128 L640 176 Z" fill="#38bdf8" opacity="0"/><rect x="420" y="272" width="42" height="30" rx="6" fill="#111827" stroke="#38bdf8" stroke-width="3"/>`+tecnicoSVG(392,254,.95,"aponta"),"Inspeção com termovisor")},
{id:"medidor",legenda:"Instalando o medidor no padrão do cliente… display ligado! 🔢⚡",svg:()=>cenaBase(cidadeSVG("acende")+casaSVG("acende")+posteCenaSVG(`<path d="M548 150 Q430 196 306 258" stroke="#facc15" stroke-width="4" fill="none"/>`)+`<g><rect x="300" y="252" width="58" height="84" rx="8" fill="#e5e7eb" stroke="#64748b" stroke-width="3"/><rect class="display" x="310" y="264" width="38" height="20" rx="3" fill="#22c55e"/><circle cx="329" cy="306" r="13" fill="none" stroke="#334155" stroke-width="4"/><path d="M329 306 l8 -8" stroke="#dc2626" stroke-width="3"/></g>`+tecnicoSVG(410,254,.95,"aponta"),"Instalação de medidor no padrão do cliente")},
{id:"poda",legenda:"Poda de árvore perto da rede… afastamento seguro! 🌳✂️",svg:()=>cenaBase(cidadeSVG("acende")+posteCenaSVG("")+`<g><rect x="238" y="292" width="26" height="116" fill="#5b3a1e"/><circle cx="252" cy="238" r="72" fill="#166534"/><circle cx="196" cy="272" r="48" fill="#15803d"/><circle cx="312" cy="272" r="46" fill="#14532d"/><g class="galho-cai"><path d="M292 206 Q392 150 470 128" stroke="#5b3a1e" stroke-width="13" fill="none" stroke-linecap="round"/><circle cx="452" cy="126" r="30" fill="#16a34a"/><circle cx="402" cy="150" r="24" fill="#22c55e"/></g></g><g class="serra"><rect x="392" y="196" width="52" height="12" rx="6" fill="#cbd5e1"/><rect x="378" y="190" width="20" height="24" rx="5" fill="#f97316"/></g>`+tecnicoSVG(352,238,.9,"cima"),"Poda de árvore próxima à rede elétrica")},
{id:"isolador",legenda:"Trocando o isolador da cruzeta… peça nova no lugar! 🔩",svg:()=>cenaBase(cidadeSVG("acende")+posteCenaSVG(`<g class="peca-sobe"><g fill="#a16207" stroke="#facc15" stroke-width="2"><ellipse cx="642" cy="252" rx="17" ry="10"/><ellipse cx="642" cy="236" rx="13" ry="9"/><ellipse cx="642" cy="222" rx="9" ry="8"/></g><rect x="638" y="252" width="8" height="20" fill="#94a3b8"/></g><circle cx="642" cy="92" r="34" fill="none" stroke="#facc15" stroke-width="3" stroke-dasharray="7 7" opacity=".8"/>`)+tecnicoSVG(411,254)+varaSVG,"Troca de isolador na cruzeta")},
{id:"aterramento",legenda:"Instalando o aterramento temporário… trabalho seguro! ⛓️",svg:()=>cenaBase(cidadeSVG("apaga")+posteCenaSVG(`<path class="terra-desce" d="M478 188 Q470 300 452 398 M543 188 Q540 300 452 398 M610 203 Q590 310 452 398" stroke="#f97316" stroke-width="5" fill="none"/><g fill="#e5e7eb"><rect x="466" y="180" width="24" height="16" rx="4"/><rect x="531" y="180" width="24" height="16" rx="4"/><rect x="598" y="196" width="24" height="16" rx="4"/></g><line x1="452" y1="386" x2="452" y2="416" stroke="#94a3b8" stroke-width="8"/><path d="M420 404 h64" stroke="#f97316" stroke-width="5"/>`)+tecnicoSVG(352,254,.95,"aponta"),"Instalação de aterramento temporário")},
{id:"religadora",legenda:"Religadora operando… religamento automático! 🔁⚡",svg:()=>cenaBase(cidadeSVG("acende")+posteCenaSVG(`<g><rect x="586" y="196" width="92" height="104" rx="12" fill="#334155" stroke="#94a3b8" stroke-width="3"/><rect x="600" y="212" width="64" height="34" rx="6" fill="#0f172a"/><circle class="led" cx="616" cy="229" r="8" fill="#22c55e"/><circle class="led" cx="640" cy="229" r="8" fill="#facc15" style="animation-delay:1.85s"/><path d="M600 268 h64 M600 284 h64" stroke="#64748b" stroke-width="6"/><path d="M610 196 V120 M642 196 V120" stroke="#e2e8f0" stroke-width="5"/></g>`+faiscaSVG(626,116))+tecnicoSVG(430,254,.95,"aponta"),"Religadora operando na rede")},
{id:"pararaio",legenda:"Raio no para-raios… surto escoado para a terra! ⛈️",svg:()=>cenaBase(cidadeSVG("acende")+`<g class="nuvem" fill="#334155"><ellipse cx="596" cy="52" rx="96" ry="34"/><ellipse cx="660" cy="38" rx="70" ry="30"/><ellipse cx="532" cy="40" rx="62" ry="26"/></g>`+posteCenaSVG(`<g><rect x="668" y="96" width="16" height="66" rx="7" fill="#7c2d12" stroke="#fbbf24" stroke-width="2"/><path d="M668 112 h16 M668 128 h16 M668 144 h16" stroke="#fbbf24" stroke-width="3"/><path d="M676 162 V398" stroke="#94a3b8" stroke-width="4"/></g><path class="raio" d="M640 66 L604 138 L636 138 L606 214 L688 118 L650 118 L682 66 Z" fill="#fde047" stroke="#f59e0b" stroke-width="2"/>`+faiscaSVG(676,398)),"Raio atingindo para-raios do poste")},
{id:"cesto",legenda:"Equipe no cesto aéreo… manutenção lá no alto! 🚚",svg:()=>cenaBase(cidadeSVG("acende")+posteCenaSVG(chaveFusivelCena(""))+`<rect x="196" y="348" width="190" height="46" rx="9" fill="#f59e0b"/><rect x="330" y="314" width="62" height="42" rx="8" fill="#fbbf24"/><rect x="342" y="322" width="34" height="24" rx="4" fill="#bae6fd"/><circle cx="242" cy="400" r="18" fill="#111827"/><circle cx="346" cy="400" r="18" fill="#111827"/><g class="cesto-sobe"><path d="M300 352 L486 238" stroke="#fbbf24" stroke-width="14" stroke-linecap="round"/><path d="M452 238 h76 l-10 52 h-56 Z" fill="#e5e7eb" stroke="#64748b" stroke-width="3"/></g>`+tecnicoSVG(490,128,.72,"cima"),"Equipe trabalhando em cesto aéreo")},
{id:"lancamento",legenda:"Lançamento de condutor novo… bobina girando! 🧵⚡",svg:()=>cenaBase(cidadeSVG("acende")+posteCenaSVG("")+`<g class="bobina"><circle cx="238" cy="322" r="66" fill="none" stroke="#92400e" stroke-width="16"/><circle cx="238" cy="322" r="30" fill="none" stroke="#b45309" stroke-width="10"/><path d="M238 256 v132 M172 322 h132 M192 276 l92 92 M284 276 l-92 92" stroke="#92400e" stroke-width="9"/></g><path class="cabo-lanca" d="M286 272 Q430 150 642 92" stroke="#facc15" stroke-width="5" fill="none"/>`+tecnicoSVG(392,254,.95,"cima"),"Lançamento de condutor com bobina")},
{id:"detector",legenda:"Testando tensão com o detector… apitou, tem energia! 🔊",svg:()=>cenaBase(cidadeSVG("acende")+posteCenaSVG(chaveFusivelCena(""))+`<g class="ondas" fill="none" stroke="#ef4444" stroke-width="5" stroke-linecap="round"><path d="M636 96 q26 22 0 48"/><path d="M662 82 q40 38 0 76"/></g><circle class="led" cx="618" cy="120" r="11" fill="#ef4444"/><rect x="604" y="128" width="28" height="42" rx="8" fill="#111827" stroke="#ef4444" stroke-width="3"/>`+tecnicoSVG(411,254)+varaSVG,"Teste de tensão com detector")},
{id:"iluminacao",legenda:"Iluminação pública acendendo… rua clara e segura! 💡",svg:()=>cenaBase(cidadeSVG("acende")+posteCenaSVG("")+`<g>${[120,300,470].map((x,i)=>`<rect x="${x-3}" y="300" width="6" height="108" fill="#334155"/><path d="M${x} 300 q34 -16 52 -4" stroke="#334155" stroke-width="6" fill="none"/><g class="lamp-cascata" style="animation-delay:${1.2+i*0.75}s"><circle cx="${x+54}" cy="298" r="34" fill="#facc15" opacity=".22"/><circle cx="${x+54}" cy="298" r="9" fill="#fde047"/></g>`).join("")}</g>`+tecnicoSVG(392,254,.9,"aponta"),"Iluminação pública acendendo em cascata")}
];


export const posteSVG=(x,yTopo=64,yBase=338)=>`<path d="M${x-11} ${yBase} L${x-7} ${yTopo} h14 L${x+11} ${yBase} Z" fill="#9aa7b4" stroke="#6b7280" stroke-width="1.2"/>
<text x="${x}" y="${yBase-6}" text-anchor="middle" font-size="9" fill="#5b6670">poste</text>`;
export const isolPinoSVG=(x,y)=>`<g fill="#7d8791" stroke="#4b5563" stroke-width="1">
<path d="M${x-3} ${y} v-10 h6 v10 Z"/><path d="M${x-9} ${y-10} q9 -7 18 0 l-3 6 h-12 Z"/>
<path d="M${x-7} ${y-20} q7 -6 14 0 l-2 5 h-10 Z"/><circle cx="${x}" cy="${y-27}" r="4.5"/></g>`;
export const ancoraSVG=(x,y,dir=1)=>`<g><circle cx="${x}" cy="${y}" r="6" fill="none" stroke="#4b5563" stroke-width="2.4"/><circle cx="${x}" cy="${y}" r="2" fill="#4b5563"/></g>`;
export const neutroSVG=(x,y=210)=>`<line x1="${x}" y1="${y}" x2="${x-26}" y2="${y}" stroke="#4b5563" stroke-width="3"/>
<circle cx="${x-32}" cy="${y}" r="7" fill="#374151"/><circle cx="${x-32}" cy="${y}" r="3" fill="#d1d5db"/>
<text x="${x-44}" y="${y+3}" text-anchor="end" font-size="10" fill="#5b6670">neutro</text>`;
const cotaSVG=(x1,x2,x3,rot1,rot2,y=34)=>`<g stroke="#8a939c" stroke-width="1.2">
<line x1="${x1}" y1="${y}" x2="${x3}" y2="${y}"/><line x1="${x1}" y1="${y-6}" x2="${x1}" y2="${y+6}"/>
<line x1="${x2}" y1="${y-6}" x2="${x2}" y2="${y+6}"/><line x1="${x3}" y1="${y-6}" x2="${x3}" y2="${y+6}"/></g>
<text x="${(x1+x2)/2}" y="${y-8}" text-anchor="middle" font-size="10" fill="#5b6670">${rot1}</text>
<text x="${(x2+x3)/2}" y="${y-8}" text-anchor="middle" font-size="10" fill="#5b6670">${rot2}</text>`;
export function svgEstrutura(fam,tipo,mostrarCodigo=false){
  const px=fam==="B"?74:fam==="M"?141:200;
  const cy=96;
  let xs,rotCota;
  if(fam==="B"){xs=[156,244,333];rotCota=["600","600"];}
  else if(fam==="T"){xs=[67,200,333];rotCota=["900","900"];}
  else if(fam==="TE"){xs=[84,200,316];rotCota=["1100","1100"];}
  else if(fam==="M"){xs=[82,207,333];rotCota=["850","850"];}
  else{xs=[74,200,326];rotCota=["850","850"];}
  const comTopo=mostrarCodigo===false;
  let s=`<svg viewBox="0 0 400 ${comTopo?330:226}" width="100%" role="img" aria-label="Estrutura ${fam}${tipo}">
  <rect width="400" height="${comTopo?330:226}" rx="10" fill="#f7fafc"/>
  <text x="10" y="18" font-size="9" letter-spacing="1" fill="#8a939c">VISTA FRONTAL</text>`;
  if(fam!=="U")s+=cotaSVG(xs[0],xs[1],xs[2],rotCota[0],rotCota[1]);
  s+=posteSVG(px,fam==="U"?66:tipo===3?44:66,196);
  if(fam==="U"){
    s+=`<rect x="${px-6}" y="52" width="12" height="92" fill="#8a939c" stroke="#4b5563"/>
    <text x="${px+14}" y="66" font-size="10" fill="#5b6670">suporte vertical</text>`;
    xs=[92,200,308];
    s+=xs.map((x,i)=>isolPinoSVG(x,i===1?64:96)).join("");
    s+=`<text x="58" y="72" font-size="10" fill="#5b6670">isolador de pino</text>`;
  }else{
    const w=fam==="TE"?356:296,x0=fam==="TE"?22:52;
    const corCruzeta=fam==="TE"?"#7d8791":"#8a9a7b";
    s+=`<rect x="${x0}" y="${cy}" width="${w}" height="11" fill="${corCruzeta}" stroke="#5d6e55" stroke-width="1"/>
    <rect x="${px-13}" y="${cy-3}" width="26" height="17" fill="#9aa3ab" stroke="#6b7280"/>`;
    // mão francesa: N/T/TE em V; M/B longa diagonal
    if(fam==="M"||fam==="B"){
      s+=`<line x1="${px+8}" y1="206" x2="${x0+w-34}" y2="${cy+11}" stroke="#4b5563" stroke-width="3"/>`;
    }else{
      s+=`<line x1="${px}" y1="188" x2="${x0+52}" y2="${cy+11}" stroke="#4b5563" stroke-width="3"/>
      <line x1="${px}" y1="188" x2="${x0+w-52}" y2="${cy+11}" stroke="#4b5563" stroke-width="3"/>`;
    }
    s+=`<text x="${x0+w-6}" y="${cy+30}" text-anchor="end" font-size="10" fill="#5b6670">cruzeta ${fam==="TE"?"2,80":"2,00"} m</text>
    <text x="${fam==="M"||fam==="B"?x0+w-70:268}" y="${fam==="M"||fam==="B"?cy+52:176}" font-size="10" fill="#5b6670">mão francesa</text>`;
    if(fam==="T")s+=`<rect x="194" y="76" width="12" height="44" fill="#8a939c" stroke="#4b5563"/><path d="M182 76 h36 l-9 -13 h-18 Z" fill="#5b6670"/><text x="240" y="72" font-size="10" fill="#5b6670">protetor</text>`;
    if(tipo===3){
      s+=xs.map(x=>ancoraSVG(x,cy+5)).join("");
      s+=`<text x="58" y="${cy-14}" font-size="10" fill="#5b6670">porca olhal</text>`;
      if(fam==="M"||fam==="B"||fam==="N")s+=`<path d="M${x0+w-8} ${cy+5} L368 58" stroke="#4b5563" stroke-width="2.4"/><ellipse cx="356" cy="76" rx="7" ry="11" transform="rotate(38 356 76)" fill="#7d8791" stroke="#4b5563"/><text x="366" y="52" font-size="10" fill="#5b6670">estai</text>`;
    }else{
      s+=xs.map((x,i)=>isolPinoSVG(x,fam==="T"&&i===1?cy-42:cy)).join("");
      s+=`<text x="58" y="${cy-34}" font-size="10" fill="#5b6670">isolador de pino</text>`;
      if(tipo===4)s+=xs.map(x=>ancoraSVG(x,cy+22)).join("");
      if(tipo===2)s+=`<rect x="${x0}" y="${cy+20}" width="${w}" height="8" fill="${corCruzeta}" opacity=".65"/>`;
    }
  }
  s+=neutroSVG(px,158);
  if(comTopo){
    const planY=262;
    s+=`<line x1="0" y1="208" x2="400" y2="208" stroke="#d3dfe9"/><text x="10" y="224" font-size="9" letter-spacing="1" fill="#8a939c">VISTA DE CIMA</text>`;
    s+=`<rect x="52" y="${planY-(tipo===1?4:9)}" width="296" height="7" rx="1.5" fill="#8a9a7b" stroke="#5d6e55"/>`;
    if(tipo!==1)s+=`<rect x="52" y="${planY+3}" width="296" height="7" rx="1.5" fill="#8a9a7b" stroke="#5d6e55"/>`;
    s+=`<circle cx="${px}" cy="${planY}" r="10" fill="#9aa7b4" stroke="#66788a"/>`;
    const fasesTopo=fam==="U"?[200]:xs;
    fasesTopo.forEach(x=>{
      if(tipo===1)s+=`<line x1="${x}" y1="232" x2="${x}" y2="322" stroke="#26313d" stroke-width="2.4"/><circle cx="${x}" cy="${planY}" r="5.5" fill="#6e7d8c"/>`;
      else if(tipo===2)s+=`<path d="M${x-34} 232 L${x} ${planY-6} L${x} ${planY+6} L${x+34} 322" stroke="#26313d" fill="none" stroke-width="2.4"/><circle cx="${x}" cy="${planY-6}" r="5" fill="#6e7d8c"/><circle cx="${x}" cy="${planY+6}" r="5" fill="#6e7d8c"/>`;
      else if(tipo===3)s+=`<circle cx="${x}" cy="${planY+8}" r="3.2" fill="none" stroke="#4c5e6e" stroke-width="2"/><path d="M${x} ${planY+12} v28" stroke="#26313d" stroke-width="2.2"/><path d="M${x} ${planY+8} q10 -34 4 -46" stroke="#d98a00" fill="none" stroke-width="2.2"/>`;
      else s+=`<circle cx="${x}" cy="${planY+8}" r="3.2" fill="none" stroke="#4c5e6e" stroke-width="2"/><circle cx="${x}" cy="${planY-8}" r="3.2" fill="none" stroke="#4c5e6e" stroke-width="2"/><path d="M${x+8} ${planY-40} Q${x+26} ${planY} ${x+8} ${planY+40}" stroke="#d98a00" fill="none" stroke-width="2.2"/>`;
    });
    if(tipo===3)s+=`<text x="330" y="322" font-size="9" fill="#5b7186">isolador de ancoragem</text>`;
    if(tipo===4)s+=`<text x="330" y="${planY+4}" font-size="9" fill="#5b7186">jumper</text>`;
  }
  return s+"</svg>";}
export const FAMILIAS={N:"Normal — poste no centro da cruzeta",M:"Meio-beco — cruzeta deslocada",B:"Beco — poste na extremidade",
  T:"Fase central elevada",U:"Monofásica — suporte vertical, sem cruzeta",TE:"Cruzeta de aço de 2,80 m"};
export const TIPOS={1:"Tangente ou pequenos ângulos",2:"Ângulos",3:"Encabeçamento simples (fim de linha)",4:"Ângulos e encabeçamento duplo"};
export const ESTRUTURAS=[["N",1],["N",2],["N",3],["N",4],["M",1],["M",2],["M",3],["M",4],
  ["B",1],["B",2],["B",3],["B",4],["T",1],["T",2],["TE",1],["U",1],["U",2],["U",3],["U",4]];
export const LEGADAS=new Set(["N1","N2"]);


export const MODELOS_CHAVE=[
 {id:"faca",nome:"Chave faca unipolar",secao:"7.1",clicavel:true,descricao:"Três lâminas unipolares na cruzeta. A sequência muda conforme as distâncias entre as chaves."},
 {id:"fusivel",nome:"Chave fusível / lâmina",secao:"7.3",clicavel:true,descricao:"Porta-fusíveis (ou lâminas) basculantes. Mesma sequência da faca; no fechamento, verificar o engate."},
 {id:"bypass",nome:"Chave by-pass",secao:"7.2",clicavel:true,descricao:"Conjuntos fonte/carga com lâmina horizontal de by-pass (religador/regulador). Sequência igual à da faca; abrir até 90°."},
 {id:"glv",nome:"GLV (grampo de linha viva)",secao:"7.5",clicavel:true,descricao:"Grampo de linha viva no estribo. Retirar e instalar na sequência das distâncias, com vara de manobra."},
 {id:"religadora",nome:"Chave fusível religadora",secao:"7.4",clicavel:false,descricao:"Religadora com bloqueio antes da manobra. Passo a passo na sequência de bloqueio da seção 7.4.4."},
 {id:"omni",nome:"Omni Rupter",secao:"7.6",clicavel:false,descricao:"Chave com câmara de arco e caixa de comando. Operação conjunta das três fases, passo a passo."},
 {id:"tripolar",nome:"Chave tripolar a óleo",secao:"7.8",clicavel:false,descricao:"Tanque de óleo, buchas e indicador. Conferir o equipamento e operar as três fases em conjunto."},
 {id:"capacitor",nome:"Banco de capacitor",secao:"7.7",clicavel:false,descricao:"Células capacitivas com descarga e aterramento antes de qualquer intervenção."}];
export const PASSOS_CHAVE={
 religadora:["Conferir a corrente e os limites sem DAC (6.1)","Bloquear a religadora conforme a sequência de bloqueio (7.4.4)","Abrir as chaves na ordem das distâncias (7.1.1)","Instalar placa de interdição e comunicar o COI"],
 omni:["Conferir carga e limites de manobra (6.1)","Acionar a caixa de comando da Omni Rupter","Confirmar a abertura nas três fases (câmara de arco)","Instalar placa de interdição e comunicar o COI"],
 tripolar:["Conferir nível do óleo, indicador e limites (6.1)","Acionar a alavanca da tripolar a óleo","Confirmar abertura/fechamento das três fases nas buchas","Instalar placa de interdição e comunicar o COI"],
 capacitor:["Desligar o banco de capacitor pela chave","Aguardar a descarga das células capacitivas","Aterrar o banco antes de qualquer intervenção","Instalar placa de interdição e comunicar o COI"]};
export function desenhoChave(modelo,x,aberta){
  const cor=aberta?"#94a3b8":"#d97706";
  if(modelo==="faca")return `<line x1="${x}" y1="66" x2="${x}" y2="118" stroke="#111827" stroke-width="2.5"/>
    <circle cx="${x}" cy="186" r="8" fill="#b45309"/><line x1="${x}" y1="186" x2="${aberta?x+44:x}" y2="${aberta?140:122}" stroke="#b45309" stroke-width="9" stroke-linecap="round"/>
    <circle cx="${aberta?x+48:x}" cy="${aberta?136:116}" r="10" fill="none" stroke="#f59e0b" stroke-width="4"/>
    <circle cx="${x}" cy="112" r="7" fill="#fbbf24"/><line x1="${x}" y1="194" x2="${x}" y2="238" stroke="#111827" stroke-width="2.5"/>`;
  if(modelo==="fusivel")return `<line x1="${x}" y1="66" x2="${x}" y2="112" stroke="#111827" stroke-width="2.5"/>
    <circle cx="${x}" cy="116" r="7" fill="#fbbf24"/><circle cx="${x}" cy="192" r="7" fill="#fbbf24"/>
    <g transform="rotate(${aberta?54:0} ${x} 192)"><rect x="${x-9}" y="116" width="18" height="74" rx="8" fill="#b45309" stroke="#fbbf24" stroke-width="2"/>
    <rect x="${x-12}" y="110" width="24" height="12" rx="4" fill="#e5e7eb"/><circle cx="${x}" cy="140" r="7" fill="none" stroke="#fde047" stroke-width="3"/></g>
    <line x1="${x}" y1="199" x2="${x}" y2="238" stroke="#111827" stroke-width="2.5"/>`;
  if(modelo==="bypass")return `<line x1="${x-16}" y1="66" x2="${x-16}" y2="238" stroke="#111827" stroke-width="2"/>
    <line x1="${x+16}" y1="66" x2="${x+16}" y2="238" stroke="#111827" stroke-width="2"/>
    <text x="${x-16}" y="58" text-anchor="middle" font-size="9" fill="#475569">fonte</text>
    <text x="${x+16}" y="58" text-anchor="middle" font-size="9" fill="#475569">carga</text>
    <line x1="${x-16}" y1="150" x2="${aberta?x+2:x+16}" y2="${aberta?118:150}" stroke="${cor}" stroke-width="8" stroke-linecap="round"/>
    <circle cx="${x-16}" cy="150" r="7" fill="#b45309"/><circle cx="${x+16}" cy="150" r="7" fill="#b45309"/>`;
  // GLV no estribo
  return `<path d="M${x-46} 84 Q${x} 104 ${x+46} 84" stroke="#111827" stroke-width="3" fill="none"/>
    <path d="M${x} 94 v34" stroke="#374151" stroke-width="4"/><rect x="${x-16}" y="126" width="32" height="14" rx="4" fill="#64748b"/>
    ${aberta?`<g transform="translate(34 44) rotate(24)"><rect x="${x-10}" y="140" width="20" height="34" rx="5" fill="#0e7c86"/><circle cx="${x}" cy="136" r="8" fill="none" stroke="#0e7c86" stroke-width="4"/></g>`
             :`<rect x="${x-10}" y="140" width="20" height="34" rx="5" fill="#0e7c86"/><circle cx="${x}" cy="136" r="8" fill="none" stroke="#0e7c86" stroke-width="4"/>`}
    <path d="M${x} 174 q6 34 -4 64" stroke="#111827" stroke-width="2.5" fill="none"/>`;}

export function svgChavePasso(modelo,passo,total){
  const comum=`<rect width="400" height="300" rx="10" fill="#f7fafc"/><rect y="268" width="400" height="32" fill="#e5e7eb"/>${posteSVG(200,54,272)}
  <rect x="60" y="82" width="280" height="11" fill="#8a9a7b" stroke="#5d6e55"/>`;
  let desenho="";
  if(modelo==="religadora")desenho=[110,200,290].map(x=>`<rect x="${x-20}" y="104" width="40" height="66" rx="9" fill="#475569" stroke="#1e293b"/><circle cx="${x}" cy="96" r="8" fill="#fbbf24"/><path d="M${x} 170 v44" stroke="#111827" stroke-width="2.5"/>`).join("")+
    `<rect x="158" y="222" width="84" height="34" rx="6" fill="#111827"/><text x="200" y="243" text-anchor="middle" font-size="11" fill="#facc15">BLOQUEIO</text>`;
  else if(modelo==="omni")desenho=[110,200,290].map(x=>`<path d="M${x} 96 v40" stroke="#111827" stroke-width="2.5"/><rect x="${x-15}" y="136" width="30" height="52" rx="12" fill="#0e7c86"/><text x="${x}" y="166" text-anchor="middle" font-size="9" fill="#fff">arco</text>`).join("")+
    `<rect x="150" y="216" width="100" height="42" rx="7" fill="#334155"/><circle cx="176" cy="237" r="9" fill="#22c55e"/><circle cx="224" cy="237" r="9" fill="#ef4444"/><text x="200" y="212" text-anchor="middle" font-size="10" fill="#475569">caixa de comando</text>`;
  else if(modelo==="tripolar")desenho=`<rect x="118" y="150" width="164" height="96" rx="16" fill="#365314" stroke="#1a2e05" stroke-width="3"/>
    ${[150,200,250].map(x=>`<path d="M${x} 150 v-34" stroke="#374151" stroke-width="7"/><ellipse cx="${x}" cy="108" rx="13" ry="9" fill="#7c2d12"/>`).join("")}
    <circle cx="252" cy="196" r="15" fill="#f8fafc" stroke="#111827"/><path d="M252 196 l8 -8" stroke="#dc2626" stroke-width="3"/>
    <text x="176" y="202" text-anchor="middle" font-size="12" fill="#ecfccb">tanque de óleo</text>`;
  else desenho=[110,200,290].map(x=>`<rect x="${x-26}" y="118" width="52" height="92" rx="8" fill="#64748b" stroke="#334155"/><path d="M${x-14} 134 v60 M${x} 134 v60 M${x+14} 134 v60" stroke="#334155" stroke-width="5"/><circle cx="${x}" cy="108" r="8" fill="#fbbf24"/>`).join("")+
    `<path d="M290 210 v34 h-90" stroke="#16a34a" stroke-width="4" fill="none"/><path d="M186 252 h28 M192 260 h16 M198 268 h4" stroke="#16a34a" stroke-width="4"/>`;
  return `<svg viewBox="0 0 400 300" width="100%">${comum}${desenho}
  <text x="200" y="292" text-anchor="middle" font-size="11" fill="#475569">passo ${Math.min(passo+1,total)} de ${total}</text></svg>`;}

export const PASSOS_TRAFO=["Elaborar a APR, sinalizar e delimitar a área de trabalho",
 "Comunicar o COI e desenergizar (abrir as chaves)",
 "Detectar ausência de tensão e instalar o aterramento temporário",
 "Desconectar jumpers da AT e cabos de saída da BT",
 "Içar com talha de corrente e retirar o transformador avariado",
 "Instalar o transformador novo e conferir o TAP",
 "Conectar AT e BT, reapertar conexões",
 "Retirar o aterramento, fechar as chaves e testar a tensão"];
export function svgTrafo(passo){
  const altura=passo>=5?150:passo>=4?205:150;
  return `<svg viewBox="0 0 400 330" width="100%"><rect width="400" height="330" rx="14" fill="#f7fafc"/><rect y="300" width="400" height="30" fill="#e5e7eb"/>${posteSVG(200,40,304)}
  <rect x="62" y="72" width="276" height="11" fill="#8a9a7b" stroke="#5d6e55"/>
  ${[104,200,296].map(x=>isolPinoSVG(x,72)).join("")}
  <path d="M0 36 H400" stroke="#111827" stroke-width="2.5"/>
  <g transform="translate(0 ${altura-150})"><rect x="158" y="150" width="84" height="98" rx="13" fill="#475569" stroke="#1e293b" stroke-width="3"/>
  ${[176,200,224].map(x=>`<ellipse cx="${x}" cy="140" rx="9" ry="13" fill="#7c2d12"/>`).join("")}
  <path d="M172 168 v62 M200 168 v62 M228 168 v62" stroke="#334155" stroke-width="7"/>
  <text x="200" y="204" text-anchor="middle" font-size="11" fill="#e2e8f0">TRAFO</text></g>
  ${passo>=4?`<line x1="200" y1="86" x2="200" y2="${altura}" stroke="#111827" stroke-width="3"/><rect x="184" y="112" width="32" height="24" rx="5" fill="#f59e0b"/><text x="226" y="128" font-size="10" fill="#475569">talha de corrente</text>`:""}
  ${passo>=2&&passo<7?`<path d="M242 196 v70" stroke="#16a34a" stroke-width="4"/><path d="M226 272 h32 M232 281 h20 M238 290 h8" stroke="#16a34a" stroke-width="4"/><text x="252" y="240" font-size="10" fill="#15803d">aterramento</text>`:""}
  ${passo>=7?`<circle cx="200" cy="120" r="34" fill="#facc15" opacity=".35"/><text x="200" y="322" text-anchor="middle" font-size="12" font-weight="bold" fill="#15803d">⚡ Energia restabelecida!</text>`:
    `<text x="200" y="322" text-anchor="middle" font-size="11" fill="#475569">passo ${Math.min(passo+1,8)} de 8 · manual 92483, seção 7.19</text>`}
  </svg>`;}

// Textos completos dos passos: prompt (pergunta da etapa) + por quê citando a seção,
// alinhados por índice com PASSOS_CHAVE / PASSOS_TRAFO.
export const PASSOS_DETALHE={
 religadora:[
  {prompt:"Antes de tocar na religadora, o que conferir?",porque:"A manobra só é permitida dentro dos limites de corrente sem DAC; acima deles é preciso o desligamento programado (manual de Manobras, seção 6.1)."},
  {prompt:"Corrente dentro do limite. Qual o próximo passo?",porque:"A religadora precisa estar bloqueada na sequência de bloqueio para não religar sozinha durante a manobra (seção 7.4.4)."},
  {prompt:"Religadora bloqueada. Como abrir as chaves?",porque:"A ordem segue as distâncias entre as chaves: iguais, da mais distante para a mais perto do poste; diferentes, pela regra da chave do meio (seção 7.1.1)."},
  {prompt:"Chaves abertas. Como encerrar a manobra?",porque:"A placa de interdição sinaliza o circuito impedido e o COI precisa registrar a manobra (seção 7.4)."}],
 omni:[
  {prompt:"Antes de manobrar a Omni Rupter, o que conferir?",porque:"Conferir carga e limites de manobra evita operar fora da capacidade do equipamento (seção 6.1)."},
  {prompt:"Limites conferidos. Como operar a Omni Rupter?",porque:"A operação é pela caixa de comando, que aciona as três fases em conjunto (seção 7.6)."},
  {prompt:"Comando acionado. O que confirmar?",porque:"A câmara de arco extingue o arco na abertura; é preciso confirmar a abertura nas três fases (seção 7.6)."},
  {prompt:"Abertura confirmada. Como encerrar?",porque:"Placa de interdição e comunicação ao COI fecham a manobra com segurança (seção 7.6)."}],
 tripolar:[
  {prompt:"Antes de manobrar a tripolar a óleo, o que conferir?",porque:"Nível do óleo e indicador mostram se o equipamento está apto; somam-se os limites de manobra (seções 6.1 e 7.8)."},
  {prompt:"Equipamento apto. Como operar?",porque:"A alavanca aciona simultaneamente as três fases imersas em óleo (seção 7.8)."},
  {prompt:"Alavanca acionada. O que confirmar?",porque:"Confirmar nas buchas que as três fases abriram/fecharam de fato (seção 7.8)."},
  {prompt:"Confirmado. Como encerrar a manobra?",porque:"Placa de interdição e aviso ao COI registram o estado do circuito (seção 7.8)."}],
 capacitor:[
  {prompt:"Qual o primeiro passo no banco de capacitor?",porque:"Desligar o banco pela chave retira a alimentação das células (seção 7.7)."},
  {prompt:"Banco desligado. Pode intervir já?",porque:"Não: as células guardam carga e precisam do tempo de descarga antes de qualquer toque (seção 7.7)."},
  {prompt:"Descarga aguardada. O que fazer antes de intervir?",porque:"O aterramento do banco elimina carga residual e protege a equipe (seção 7.7)."},
  {prompt:"Banco aterrado. Como encerrar?",porque:"Placa de interdição e comunicação ao COI sinalizam a intervenção (seção 7.7)."}],
 trafo:[
  {prompt:"Como começa a troca do transformador?",porque:"APR, sinalização e delimitação organizam os riscos antes de qualquer manobra (manual 92483, seção 7.19)."},
  {prompt:"Área pronta. Qual o próximo passo?",porque:"Comunicar o COI e desenergizar abrindo as chaves retira a alimentação do transformador (seção 7.19)."},
  {prompt:"Desenergizado. Pode desconectar?",porque:"Antes é obrigatório detectar ausência de tensão e instalar o aterramento temporário (seção 7.19)."},
  {prompt:"Aterrado e sem tensão. E agora?",porque:"Desconectar jumpers da AT e cabos da BT libera o transformador para a retirada (seção 7.19)."},
  {prompt:"Transformador livre. Como retirar?",porque:"O içamento com talha de corrente retira o equipamento avariado com controle da carga (seção 7.19)."},
  {prompt:"Avariado retirado. Qual o próximo passo?",porque:"Instalar o novo e conferir o TAP garante a tensão de saída correta (seção 7.19)."},
  {prompt:"Novo no poste e TAP conferido. E agora?",porque:"Conectar AT e BT com reapertos evita mau contato e aquecimento (seção 7.19)."},
  {prompt:"Tudo conectado. Como finalizar?",porque:"Só então retirar o aterramento, fechar as chaves e testar a tensão entregue (seção 7.19)."}]
};
