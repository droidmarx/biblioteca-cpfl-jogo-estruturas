"use strict";
/* Biblioteca CPFL e Jogo de Estruturas — SENAI · created by Guilherme Ortiz · turma 2026
   HTML5 + CSS + JavaScript puro. Dados expansíveis em dados/manuais.js */
const $=id=>document.getElementById(id);
const norm=s=>(s||"").toString().normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const embaralhar=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(v=>v[1]);
const esc=s=>(s||"").toString().replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

/* ---------- Placar / histórico (salvos no aparelho) ---------- */
let pontos=+(localStorage.getItem("cpfl-pontos")||0);
let sequencia=+(localStorage.getItem("cpfl-sequencia")||0);
let historicoJogo=JSON.parse(localStorage.getItem("cpfl-historico-jogo")||"[]");
function salvarPlacar(){localStorage.setItem("cpfl-pontos",pontos);localStorage.setItem("cpfl-sequencia",sequencia);
  localStorage.setItem("cpfl-historico-jogo",JSON.stringify(historicoJogo.slice(0,30)));
  if($("placar"))$("placar").textContent=pontos;
  if($("sequencia"))$("sequencia").textContent=sequencia;
  if($("placar-topo"))$("placar-topo").textContent="⭐ "+pontos+" pts";
  if($("historico-jogo"))$("historico-jogo").innerHTML=historicoJogo.length?
    "<h4>Últimas jogadas</h4><ul>"+historicoJogo.slice(0,8).map(h=>`<li>${h.ok?"✅":"❌"} ${esc(h.texto)} <small>(${h.pts>0?"+":""}${h.pts})</small></li>`).join("")+"</ul>":"";}
function pontuar(ok,texto){const pts=ok?100:-30;pontos=Math.max(0,pontos+pts);sequencia=ok?sequencia+1:0;
  historicoJogo.unshift({ok,texto,pts,quando:new Date().toISOString()});salvarPlacar();return pts;}
function feedback(html,ok){const f=$("feedback");if(f)f.innerHTML=`<div class="feedback-card ${ok?"ok":"erro"}">${html}</div>`;}

/* ============================================================
   INTRODUÇÃO — SENAI + cena temática aleatória
   ============================================================ */
function cidadeSVG(modo){ // modo: acende | apaga | pisca | casa-acende | casa-apaga
  let janelas="";const predios=[[8,255,86,165],[102,225,68,195],[178,272,92,148],[628,240,66,180],[702,272,90,148],[272,292,56,128]];
  predios.forEach(([x,y,w,h],pi)=>{janelas+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#0b1226"/>`;
    for(let r=0;r<Math.floor(h/30);r++)for(let c=0;c<Math.floor(w/22);c++){
      const d=((pi*7+r*3+c*5)%9)*0.16;
      const cls=modo==="apaga"?"janela apaga":modo==="pisca"?"janela pisca":"janela acende";
      janelas+=`<rect class="${cls}" style="animation-delay:${(2.6+d).toFixed(2)}s" x="${x+8+c*22}" y="${y+12+r*30}" width="11" height="15" rx="2"/>`;}});
  const lamp=(x,y,d)=>`<g class="lampada ${modo==="apaga"?"apaga":"acende"}" style="animation-delay:${2.6+d}s"><circle cx="${x}" cy="${y}" r="30" fill="#facc15" opacity=".16"/><circle cx="${x}" cy="${y}" r="7" fill="#fde047"/></g><rect x="${x-3}" y="${y}" width="6" height="${420-y}" fill="#334155"/>`;
  return janelas+lamp(70,322,0)+lamp(728,314,.35);}
function tecnicoSVG(x,y,escala=1,pose="vara"){return `<g transform="translate(${x} ${y}) scale(${escala})">
  <path d="M-14 78 L-28 150 M14 78 L30 150" stroke="#1e3a8a" stroke-width="17" stroke-linecap="round"/>
  <path d="M-42 154 h32 M18 154 h34" stroke="#111827" stroke-width="10" stroke-linecap="round"/>
  <path d="M-28 0 h56 l7 84 h-70 Z" fill="#f97316"/><path d="M-29 28 h62 M-31 56 h66" stroke="#fde047" stroke-width="8"/>
  <circle cx="0" cy="-30" r="24" fill="#f2c29b"/><path d="M-28 -34 a28 28 0 0 1 56 0 Z" fill="#facc15"/>
  <rect x="-34" y="-38" width="68" height="9" rx="4" fill="#eab308"/>
  ${pose==="vara"?`<path d="M-12 14 L44 48" stroke="#f97316" stroke-width="16" stroke-linecap="round"/><circle cx="48" cy="50" r="10" fill="#fef3c7"/>`:
    pose==="cima"?`<path d="M12 10 L52 -34" stroke="#f97316" stroke-width="16" stroke-linecap="round"/><circle cx="55" cy="-38" r="10" fill="#fef3c7"/>`:
    `<path d="M14 12 L54 6" stroke="#f97316" stroke-width="16" stroke-linecap="round"/><circle cx="58" cy="6" r="10" fill="#fef3c7"/>`}
  </g>`;}
function posteCenaSVG(extra=""){return `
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
const ESTILO_CENA=`<style>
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
</style>`;
function cenaBase(conteudo,rotulo){return `<svg class="intro-svg" viewBox="0 0 800 420" role="img" aria-label="${esc(rotulo)}">${ESTILO_CENA}
<circle cx="105" cy="58" r="25" fill="#e2e8f0" opacity=".9"/>
<g fill="#fff"><circle cx="190" cy="42" r="2"/><circle cx="310" cy="66" r="2"/><circle cx="706" cy="38" r="2"/><circle cx="758" cy="92" r="2"/></g>
${conteudo}<rect y="406" width="800" height="14" fill="#111827"/></svg>`;}
const chaveFusivelCena=cls=>`<line x1="610" y1="99" x2="610" y2="120" stroke="#e2e8f0" stroke-width="4"/><circle cx="610" cy="124" r="8" fill="#fbbf24"/>
<g class="${cls}"><rect x="601" y="124" width="18" height="76" rx="8" fill="#b45309" stroke="#fbbf24" stroke-width="2"/><rect x="598" y="118" width="24" height="13" rx="4" fill="#e5e7eb"/><circle cx="610" cy="148" r="7" fill="none" stroke="#fde047" stroke-width="3"/></g>
<circle cx="610" cy="203" r="8" fill="#fbbf24"/><line x1="610" y1="203" x2="610" y2="244" stroke="#e2e8f0" stroke-width="4"/>`;
const faiscaSVG=(x=610,y=116)=>`<g class="faisca" stroke="#fef08a" stroke-width="3" stroke-linecap="round"><path d="M${x} ${y} l-22 -18 M${x} ${y} l4 -28 M${x} ${y} l24 -16 M${x} ${y} l-30 4 M${x} ${y} l30 2"/></g><circle class="brilho" cx="${x}" cy="${y+8}" r="42" fill="#facc15" opacity="0"/>`;
const varaSVG=`<g class="vara-move"><line x1="448" y1="306" x2="662" y2="152" stroke="#fde68a" stroke-width="8" stroke-linecap="round"/><circle cx="666" cy="149" r="10" fill="none" stroke="#e5e7eb" stroke-width="4"/></g>`;
const casaSVG=modo=>`<g><rect x="96" y="282" width="190" height="126" fill="#1f2937"/><path d="M82 284 L191 214 L300 284 Z" fill="#7c2d12"/>
<rect class="casa-luz ${modo}" style="animation-delay:2.7s" x="126" y="312" width="42" height="42" rx="4"/><rect class="casa-luz ${modo}" style="animation-delay:2.95s" x="214" y="312" width="42" height="42" rx="4"/>
<rect x="176" y="352" width="34" height="56" fill="#451a03"/></g>`;
const INTROS=[
{id:"fechar",legenda:"Fechando a chave fusível… ⚡ Energia restabelecida!",svg:()=>cenaBase(cidadeSVG("acende")+posteCenaSVG(chaveFusivelCena("cartucho-fecha")+faiscaSVG())+tecnicoSVG(411,254)+varaSVG,"Técnico fechando chave fusível e acendendo a cidade")},
{id:"abrir",legenda:"Abrindo a chave para manobra programada… a cidade apaga com segurança.",svg:()=>cenaBase(cidadeSVG("apaga")+posteCenaSVG(chaveFusivelCena("cartucho-abre")+faiscaSVG())+tecnicoSVG(411,254)+varaSVG,"Técnico abrindo chave e desligando as luzes da cidade")},
{id:"corte",legenda:"Corte do ramal de serviço do cliente…",svg:()=>cenaBase(cidadeSVG("acende")+casaSVG("apaga")+posteCenaSVG(`<path class="cabo-corta" d="M548 150 Q420 190 292 252" stroke="#facc15" stroke-width="4" fill="none"/>`+faiscaSVG(292,252))+`<g stroke="#cbd5e1" stroke-width="7"><line x1="318" y1="408" x2="356" y2="238"/><line x1="368" y1="408" x2="382" y2="238"/></g>`+tecnicoSVG(352,196,.82,"cima"),"Técnico cortando ramal de serviço do cliente")},
{id:"estouro",legenda:"Estourou a chave fusível ao fechar! 💥 Afastar e avaliar.",svg:()=>cenaBase(cidadeSVG("pisca")+posteCenaSVG(chaveFusivelCena("cartucho-cai")+`<circle class="estouro" cx="610" cy="150" r="58" fill="#fef08a"/><g class="estouro" stroke="#f97316" stroke-width="6" stroke-linecap="round"><path d="M610 150 l-72 -52 M610 150 l10 -84 M610 150 l76 -44 M610 150 l-88 18 M610 150 l88 12"/></g>`)+tecnicoSVG(392,254)+varaSVG,"Chave fusível estourando ao fechar")},
{id:"religacao",legenda:"Religação do cliente… a casa acende de novo! 🏠⚡",svg:()=>cenaBase(cidadeSVG("acende")+casaSVG("acende")+posteCenaSVG(`<path d="M548 150 Q420 190 292 252" stroke="#facc15" stroke-width="4" fill="none"/>`+faiscaSVG(292,252))+`<g stroke="#cbd5e1" stroke-width="7"><line x1="318" y1="408" x2="356" y2="238"/><line x1="368" y1="408" x2="382" y2="238"/></g>`+tecnicoSVG(352,196,.82,"cima"),"Técnico religando o cliente")},
{id:"trafo",legenda:"Troca de transformador com guindaste…",svg:()=>cenaBase(cidadeSVG("acende")+posteCenaSVG(`<g class="trafo-sobe"><rect x="586" y="286" width="74" height="92" rx="12" fill="#475569" stroke="#94a3b8" stroke-width="3"/><g fill="#7c2d12"><ellipse cx="604" cy="278" rx="9" ry="13"/><ellipse cx="623" cy="274" rx="9" ry="13"/><ellipse cx="642" cy="278" rx="9" ry="13"/></g><path d="M596 300 v64 M623 300 v64 M650 300 v64" stroke="#334155" stroke-width="7"/></g>`)+`<rect x="300" y="352" width="150" height="42" rx="8" fill="#f59e0b"/><circle cx="338" cy="400" r="17" fill="#111827"/><circle cx="414" cy="400" r="17" fill="#111827"/><path d="M372 352 L610 168" stroke="#fbbf24" stroke-width="13" stroke-linecap="round"/><line x1="610" y1="168" x2="623" y2="286" stroke="#e5e7eb" stroke-width="3"/>`+tecnicoSVG(486,258,.9,"aponta"),"Troca de transformador com guindaste")},
{id:"faca",legenda:"Manobra de chave faca… movimento rápido e firme!",svg:()=>cenaBase(cidadeSVG("acende")+posteCenaSVG(`<circle cx="610" cy="196" r="9" fill="#b45309"/><g class="lamina"><line x1="610" y1="196" x2="610" y2="118" stroke="#d97706" stroke-width="11" stroke-linecap="round"/><circle cx="610" cy="112" r="11" fill="none" stroke="#fde047" stroke-width="4"/></g><circle cx="610" cy="108" r="8" fill="#fbbf24"/><g class="arco" stroke="#7dd3fc" stroke-width="4" fill="none"><path d="M596 112 q14 -22 28 0 q-14 10 -28 0"/></g>`+faiscaSVG(610,108))+tecnicoSVG(411,254)+varaSVG,"Manobra de chave faca com arco")},
{id:"inspecao",legenda:"Inspeção com termovisor e GLV… ponto quente localizado! 🔍",svg:()=>cenaBase(cidadeSVG("acende")+posteCenaSVG(chaveFusivelCena("")+`<circle cx="610" cy="150" r="26" fill="#ef4444" opacity=".55"/><circle cx="610" cy="150" r="12" fill="#f97316"/>`)+`<path class="feixe" d="M452 286 L586 128 L640 176 Z" fill="#38bdf8" opacity="0"/><rect x="420" y="272" width="42" height="30" rx="6" fill="#111827" stroke="#38bdf8" stroke-width="3"/>`+tecnicoSVG(392,254,.95,"aponta"),"Inspeção com termovisor")}
];
let introTimer=null,introFechada=false;
function fecharIntro(){if(introFechada)return;introFechada=true;clearTimeout(introTimer);
  const i=$("intro");if(!i)return;i.classList.add("saindo");document.body.classList.remove("intro-ativa");
  setTimeout(()=>{i.classList.add("oculta");i.remove();},750);}
function iniciarIntro(){const intro=$("intro");if(!intro)return;document.body.classList.add("intro-ativa");
  const ultima=localStorage.getItem("cpfl-ultima-intro");
  const opcoes=INTROS.filter(c=>c.id!==ultima);
  const cena=opcoes[Math.floor(Math.random()*opcoes.length)]||INTROS[0];
  localStorage.setItem("cpfl-ultima-intro",cena.id);
  if($("intro-cena"))$("intro-cena").innerHTML=cena.svg();
  if($("intro-legenda"))$("intro-legenda").textContent=cena.legenda;
  const reduzido=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const duracao=reduzido?1000:7600;
  const prog=$("intro-progresso");
  if(prog){prog.style.transition="none";prog.style.width="0%";requestAnimationFrame(()=>{prog.style.transition=`width ${duracao}ms linear`;prog.style.width="100%";});}
  introTimer=setTimeout(fecharIntro,duracao);
  if($("intro-pular"))$("intro-pular").addEventListener("click",fecharIntro);
  if($("intro-entrar"))$("intro-entrar").addEventListener("click",fecharIntro);}

/* ============================================================
   ABAS
   ============================================================ */
function ativarAba(nome){document.querySelectorAll(".aba").forEach(b=>b.classList.toggle("ativa",b.dataset.aba===nome));
  document.querySelectorAll(".painel").forEach(p=>p.classList.toggle("ativa",p.id==="aba-"+nome));}
document.querySelectorAll(".aba").forEach(b=>b.addEventListener("click",()=>ativarAba(b.dataset.aba)));

/* ============================================================
   BIBLIOTECA
   ============================================================ */
let filtroManual="todos";
function renderFiltros(){const c=$("filtros-manuais");if(!c)return;
  c.innerHTML=[{id:"todos",titulo:"Todos os manuais"},...window.MANUAIS].map(m=>
    `<button type="button" class="chip ${String(filtroManual)===String(m.id)?"ativa":""}" data-filtro="${m.id}">${m.icone?m.icone+" ":""}${esc(m.titulo)}</button>`).join("");
  c.querySelectorAll("[data-filtro]").forEach(b=>b.addEventListener("click",()=>{filtroManual=b.dataset.filtro;renderFiltros();renderBiblioteca();}));}
function renderBiblioteca(){const termo=norm($("busca")?$("busca").value:"");
  let totalCaps=0;
  const html=window.MANUAIS.filter(m=>filtroManual==="todos"||String(m.id)===String(filtroManual)).map(m=>{
    const caps=m.capitulos.filter(c=>!termo||norm(m.titulo+" "+m.resumo+" "+c[0]+" "+c[1]).includes(termo));
    if(termo&&!caps.length&&!norm(m.titulo+" "+m.resumo).includes(termo))return"";
    totalCaps+=caps.length;
    return `<article class="manual-card" style="--cor-manual:${esc(m.cor||"#f59e0b")}">
      <div class="manual-cabecalho"><span class="manual-icone">${esc(m.icone||"📘")}</span>
      <div><h3>${esc(m.titulo)}</h3><small>Manual ${m.id} · ${m.capitulos.length} capítulos indexados</small></div></div>
      <p>${esc(m.resumo)}</p>
      <ul class="capitulos">${caps.map(c=>`<li><b>${esc(c[0])}</b><span>${esc(c[1])}</span></li>`).join("")}</ul>
      <a class="btn-pdf" href="${esc(m.url)}" target="_blank" rel="noopener">Abrir PDF original ↗</a></article>`;}).join("");
  if($("lista-manuais"))$("lista-manuais").innerHTML=html||'<p class="vazio">Nada encontrado. Tente “GLV”, “B3”, “religação” ou “transformador”.</p>';
  if($("resumo-biblioteca"))$("resumo-biblioteca").textContent=termo?
    `${totalCaps} capítulo(s) encontrado(s) para “${$("busca").value}”.`:
    `${window.MANUAIS.length} manuais · ${window.MANUAIS.reduce((s,m)=>s+m.capitulos.length,0)} capítulos indexados · toque em um manual para filtrar.`;}
if($("busca"))$("busca").addEventListener("input",renderBiblioteca);

/* ============================================================
   PERGUNTAR À BIBLIOTECA
   ============================================================ */
let historicoPerguntas=JSON.parse(localStorage.getItem("cpfl-historico-perguntas")||"[]");
function renderHistoricoPerguntas(){const h=$("historico-perguntas");if(!h)return;
  h.innerHTML=historicoPerguntas.length?"<h4>Perguntas recentes</h4><ul>"+historicoPerguntas.slice(0,6).map(p=>`<li>${esc(p)}</li>`).join("")+"</ul>":"";}
function renderSugeridas(){const c=$("perguntas-sugeridas");if(!c)return;
  const sug=embaralhar(window.PERGUNTAS.filter(p=>p.titulo)).slice(0,6);
  c.innerHTML=sug.map(p=>`<button type="button" class="sugerida" data-q="${esc(p.titulo)}">${esc(p.titulo)}</button>`).join("");
  c.querySelectorAll("[data-q]").forEach(b=>b.addEventListener("click",()=>{$("pergunta").value=b.dataset.q;perguntar();}));}
function perguntar(){const bruto=$("pergunta")?$("pergunta").value.trim():"";if(!bruto)return;
  const q=norm(bruto);const palavras=q.split(/[^a-z0-9]+/).filter(w=>w.length>2);
  const ranked=window.PERGUNTAS.map(p=>{const chaves=norm(p.q).split(/\s+/);
      let s=0;chaves.forEach(k=>{if(q.includes(k))s+=k.length>4?3:2;});
      palavras.forEach(w=>{if(norm(p.titulo+" "+p.a).includes(w))s+=1;});return{p,s};})
    .sort((a,b)=>b.s-a.s);
  const hit=ranked[0];
  historicoPerguntas.unshift(bruto);historicoPerguntas=historicoPerguntas.slice(0,12);
  localStorage.setItem("cpfl-historico-perguntas",JSON.stringify(historicoPerguntas));renderHistoricoPerguntas();
  if(hit&&hit.s>=3){$("resposta").innerHTML=`<div class="resposta-card"><p>${esc(hit.p.a)}</p>
    <p class="fonte">📖 Fonte: manual ${esc(hit.p.s)} — confira sempre o PDF original antes de executar em campo.</p></div>`;}
  else{const caps=[];window.MANUAIS.forEach(m=>m.capitulos.forEach(c=>{
      if(palavras.some(w=>norm(c[1]).includes(w)))caps.push({m,c});}));
    $("resposta").innerHTML=`<div class="resposta-card"><p>Não achei uma resposta direta nos resumos indexados.`+
      (caps.length?` Capítulos relacionados:</p><ul>${caps.slice(0,5).map(({m,c})=>`<li><b>${esc(m.titulo)}</b> · seção ${esc(c[0])} — ${esc(c[1])}</li>`).join("")}</ul>`:
      ` Tente buscar na Biblioteca ou abra o PDF original do manual.</p>`)+`</div>`;}}
if($("btn-perguntar"))$("btn-perguntar").addEventListener("click",perguntar);
if($("pergunta"))$("pergunta").addEventListener("keydown",e=>{if(e.key==="Enter")perguntar();});

/* ============================================================
   DESENHOS SVG — poste, cruzeta, isoladores, estruturas
   Fiéis ao manual 92473: vista frontal + vista de cima, cotas
   ============================================================ */
const posteSVG=(x,yTopo=64,yBase=338)=>`<rect x="${x-10}" y="${yTopo}" width="20" height="${yBase-yTopo}" fill="#9ca3af" stroke="#4b5563"/>
<rect x="${x-15}" y="${yBase-8}" width="30" height="12" fill="#6b7280"/>
<text x="${x}" y="${yBase+18}" text-anchor="middle" font-size="10" fill="#475569">poste</text>`;
const isolPinoSVG=(x,y)=>`<rect x="${x-3}" y="${y-16}" width="6" height="16" fill="#374151"/>
<ellipse cx="${x}" cy="${y-21}" rx="12" ry="7" fill="#7c2d12"/><ellipse cx="${x}" cy="${y-29}" rx="9" ry="6" fill="#9a3412"/>
<ellipse cx="${x}" cy="${y-36}" rx="6" ry="5" fill="#b45309"/>`;
const ancoraSVG=(x,y,dir=1)=>`<g>${[0,1,2,3].map(i=>`<ellipse cx="${x+dir*i*14}" cy="${y}" rx="8" ry="11" fill="#065f46" stroke="#022c22"/>`).join("")}</g>`;
const neutroSVG=x=>`<circle cx="${x}" cy="196" r="11" fill="none" stroke="#374151" stroke-width="4"/>
<path d="M0 196 H${x-11} M${x+11} 196 H400" stroke="#6b7280" stroke-width="2.5"/>
<text x="${x+16}" y="200" font-size="10" fill="#475569">neutro (roldana)</text>`;
function svgEstrutura(fam,tipo,mostrarCodigo=false){
  // fam: N M B T U TE · tipo 1 tangente 2 ângulo 3 encabeçamento simples 4 duplo
  const px=fam==="B"?92:fam==="M"?158:200;
  const cy=96; // cruzeta
  let xs,cota,rotuloCota;
  if(fam==="B"){xs=[112,200,288];cota="600 · 600 mm";}
  else if(fam==="T"){xs=[92,200,308];cota="900 · 900 mm";}
  else if(fam==="TE"){xs=[62,200,338];cota="cruzeta de aço 2,80 m";}
  else{xs=[102,200,298];cota="850 · 850 mm";}
  let s=`<svg viewBox="0 0 400 372" width="100%" role="img" aria-label="Estrutura ${fam}${tipo}">
  <rect width="400" height="372" fill="#e0f2fe"/><rect y="336" width="400" height="36" fill="#86efac"/>
  <text x="12" y="22" font-size="11" font-weight="bold" fill="#334155">VISTA FRONTAL</text>`;
  s+=posteSVG(px);
  if(fam==="U"){
    s+=`<rect x="${px-7}" y="38" width="14" height="86" fill="#6b7280" stroke="#374151"/>
    <text x="${px+16}" y="52" font-size="10" fill="#475569">suporte vertical (sem cruzeta)</text>`;
    xs=[78,200,322];
    s+=xs.map((x,i)=>isolPinoSVG(x,i===1?52:82)).join("");
    s+=`<path d="M0 46 H400" stroke="#111827" stroke-width="2.5"/><path d="M0 76 H400" stroke="#111827" stroke-width="2" opacity=".55"/>`;
  }else{
    const w=fam==="TE"?330:280,x0=200-w/2;
    s+=`<rect x="${x0}" y="${cy}" width="${w}" height="15" fill="${fam==="TE"?"#64748b":"#92400e"}" stroke="#451a03"/>
    <line x1="${px}" y1="${cy+58}" x2="${x0+26}" y2="${cy+15}" stroke="#374151" stroke-width="5"/>
    <line x1="${px}" y1="${cy+58}" x2="${x0+w-26}" y2="${cy+15}" stroke="#374151" stroke-width="5"/>
    <text x="200" y="${cy+34}" text-anchor="middle" font-size="10" fill="#475569">${fam==="TE"?"cruzeta de aço 2,80 m":"cruzeta 2,00 m"} · fases ${cota}</text>`;
    if(fam==="T")s+=`<rect x="193" y="58" width="14" height="40" fill="#6b7280"/><path d="M182 58 h36 l-8 -12 h-20 Z" fill="#0ea5e9"/><text x="238" y="54" font-size="10" fill="#475569">fase central elevada + protetor</text>`;
    if(tipo===2){ // ângulo: cruzeta dupla, 6 isoladores
      s+=`<rect x="${x0}" y="${cy+30}" width="${w}" height="13" fill="#92400e" stroke="#451a03" opacity=".9"/>`;
      s+=xs.map(x=>isolPinoSVG(x,cy)).join("")+xs.map(x=>isolPinoSVG(x,cy+30)).join("");
      s+=xs.map(x=>`<path d="M0 ${cy-38} L${x} ${cy-38} L400 ${cy+6}" stroke="#111827" fill="none" stroke-width="2.2"/>`).join("");
    }else if(tipo===1){ // tangente: laço pré-formado
      s+=xs.map((x,i)=>isolPinoSVG(x,fam==="T"&&i===1?cy-38:cy)).join("");
      s+=xs.map((x,i)=>{const y=fam==="T"&&i===1?cy-76:cy-38;
        return `<path d="M0 ${y} H400" stroke="#111827" stroke-width="2.4"/><path d="M${x-14} ${y+4} q14 10 28 0" stroke="#b45309" fill="none" stroke-width="3"/>`;}).join("");
    }else if(tipo===3){ // encabeçamento simples
      s+=xs.map(x=>ancoraSVG(x+8,cy+8,1)).join("");
      s+=xs.map(x=>`<path d="M0 ${cy+8} H${x+8} M${x+58} ${cy+8} q26 44 -6 92" stroke="#111827" fill="none" stroke-width="2.3"/>`).join("");
      if(fam==="B"||fam==="M")s+=`<line x1="${px}" y1="178" x2="336" y2="336" stroke="#374151" stroke-width="4"/><text x="300" y="286" font-size="10" fill="#475569">estai</text>`;
    }else{ // encabeçamento duplo + jumpers
      s+=xs.map(x=>ancoraSVG(x-52,cy+8,1)+ancoraSVG(x+8,cy+8,1)).join("");
      s+=`<path d="M0 ${cy+8} H400" stroke="#111827" stroke-width="2" opacity=".35"/>`;
      s+=xs.map(x=>`<path d="M${x-4} ${cy+8} q4 40 12 40" stroke="#b45309" fill="none" stroke-width="3"/>`).join("");
    }
  }
  s+=neutroSVG(px);
  // vista de cima (inset)
  const vx=316,vy=238;
  s+=`<g><rect x="${vx-44}" y="${vy-40}" width="88" height="86" rx="8" fill="#f8fafc" stroke="#94a3b8"/>
  <text x="${vx}" y="${vy-26}" text-anchor="middle" font-size="9" font-weight="bold" fill="#334155">VISTA DE CIMA</text>
  <circle cx="${vx+(fam==="B"?-30:fam==="M"?-14:0)}" cy="${vy+8}" r="7" fill="#9ca3af" stroke="#4b5563"/>
  ${fam==="U"?`<circle cx="${vx}" cy="${vy+8}" r="4" fill="#374151"/>`:`<line x1="${vx-36}" y1="${vy+8}" x2="${vx+36}" y2="${vy+8}" stroke="#92400e" stroke-width="6"/>`}
  ${tipo===2?`<path d="M${vx-40} ${vy-12} L${vx} ${vy+2} L${vx+40} ${vy+26}" stroke="#111827" fill="none" stroke-width="2"/>`:
    tipo===1?`<line x1="${vx-40}" y1="${vy+2}" x2="${vx+40}" y2="${vy+2}" stroke="#111827" stroke-width="2"/>`:
    `<line x1="${vx-40}" y1="${vy+2}" x2="${vx+8}" y2="${vy+2}" stroke="#111827" stroke-width="2"/><path d="M${vx+8} ${vy+2} q18 16 32 10" stroke="#b45309" fill="none" stroke-width="2"/>`}
  </g>`;
  if(mostrarCodigo)s+=`<circle cx="${px}" cy="262" r="17" fill="#facc15" stroke="#92400e"/><text x="${px}" y="267" text-anchor="middle" font-size="12" font-weight="bold">${fam}${tipo}</text>`;
  return s+"</svg>";}
const FAMILIAS={N:"Normal — poste no centro da cruzeta",M:"Meio-beco — cruzeta deslocada",B:"Beco — poste na extremidade, mão francesa longa",
  T:"Fase central elevada em suporte vertical",U:"Suporte vertical, sem cruzeta",TE:"Cruzeta de aço de 2,80 m"};
const TIPOS={1:"Tangente",2:"Ângulo (cruzeta dupla)",3:"Encabeçamento simples",4:"Encabeçamento duplo"};
const ESTRUTURAS=[["N",1],["N",2],["N",3],["N",4],["M",1],["M",2],["M",3],["M",4],
  ["B",1],["B",2],["B",3],["B",4],["T",1],["T",2],["TE",1],["U",1],["U",2],["U",3],["U",4]];

/* ============================================================
   JOGO — CHAVES (todos os modelos e distâncias)
   ============================================================ */
let modoAtual="chaves",estado={};
const MODELOS_CHAVE=[
 {id:"faca",nome:"Chave faca unipolar",secao:"7.1",clicavel:true},
 {id:"fusivel",nome:"Chave fusível / lâmina",secao:"7.3",clicavel:true},
 {id:"bypass",nome:"Chave by-pass",secao:"7.2",clicavel:true},
 {id:"glv",nome:"GLV (grampo de linha viva)",secao:"7.5",clicavel:true},
 {id:"religadora",nome:"Chave fusível religadora",secao:"7.4",clicavel:false},
 {id:"omni",nome:"Omni Rupter",secao:"7.6",clicavel:false},
 {id:"tripolar",nome:"Chave tripolar a óleo",secao:"7.8",clicavel:false},
 {id:"capacitor",nome:"Banco de capacitor",secao:"7.7",clicavel:false}];
const PASSOS_CHAVE={
 religadora:["Conferir a corrente e os limites sem DAC (6.1)","Bloquear a religadora conforme a sequência de bloqueio (7.4.4)","Abrir as chaves na ordem das distâncias (7.1.1)","Instalar placa de interdição e comunicar o COI"],
 omni:["Conferir carga e limites de manobra (6.1)","Acionar a caixa de comando da Omni Rupter","Confirmar a abertura nas três fases (câmara de arco)","Instalar placa de interdição e comunicar o COI"],
 tripolar:["Conferir nível do óleo, indicador e limites (6.1)","Acionar a alavanca da tripolar a óleo","Confirmar abertura/fechamento das três fases nas buchas","Instalar placa de interdição e comunicar o COI"],
 capacitor:["Desligar o banco de capacitor pela chave","Aguardar a descarga das células capacitivas","Aterrar o banco antes de qualquer intervenção","Instalar placa de interdição e comunicar o COI"]};
function desenhoChave(modelo,x,aberta){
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
function svgChavesClicaveis(){
  const xs=estado.distancias==="iguais"?[78,178,278]:[56,146,282];
  const rotulos=["longe do poste","meio","perto do poste"];
  return `<svg viewBox="0 0 400 372" width="100%"><rect width="400" height="372" fill="#e0f2fe"/>
  <rect y="336" width="400" height="36" fill="#86efac"/>${posteSVG(344)}
  <rect x="34" y="96" width="330" height="15" fill="#92400e" stroke="#451a03"/>
  <line x1="344" y1="154" x2="60" y2="111" stroke="#374151" stroke-width="5"/>
  <path d="M0 66 H400" stroke="#111827" stroke-width="2.5"/>
  ${xs.map((x,i)=>`<g class="clicavel" onclick="tocarChave(${i})" role="button" aria-label="Chave ${rotulos[i]}">
    <rect x="${x-34}" y="44" width="76" height="212" fill="transparent"/>${desenhoChave(estado.modelo,x,estado.abertas[i])}
    <text x="${x}" y="262" text-anchor="middle" font-size="11" font-weight="bold" fill="#334155">${rotulos[i]}</text>
    <text x="${x}" y="278" text-anchor="middle" font-size="10" fill="${estado.abertas[i]?"#dc2626":"#16a34a"}">${estado.abertas[i]?"ABERTA":"FECHADA"}</text></g>`).join("")}
  <text x="200" y="316" text-anchor="middle" font-size="11" fill="#475569">distâncias ${estado.distancias} · toque nas chaves na ordem do manual</text></svg>`;}
function svgChavePasso(modelo,passo,total){
  const comum=`<rect width="400" height="300" fill="#e0f2fe"/><rect y="268" width="400" height="32" fill="#86efac"/>${posteSVG(200,54,272)}
  <rect x="60" y="82" width="280" height="14" fill="#92400e" stroke="#451a03"/>`;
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
function controlesChaves(){
  const m=MODELOS_CHAVE.find(x=>x.id===estado.modelo);
  $("jogo-controles").innerHTML=`
   <div class="opcoes">${MODELOS_CHAVE.map(x=>`<button type="button" class="${x.id===estado.modelo?"ativa":""}" onclick="escolherModelo('${x.id}')">${x.nome}</button>`).join("")}</div>
   ${m.clicavel?`<div class="opcoes">
     <button type="button" class="${estado.operacao==="abrir"?"ativa":""}" onclick="definirOperacao('abrir')">Abrir</button>
     <button type="button" class="${estado.operacao==="fechar"?"ativa":""}" onclick="definirOperacao('fechar')">Fechar</button>
     <button type="button" class="${estado.distancias==="iguais"?"ativa":""}" onclick="definirDistancias('iguais')">Distâncias iguais</button>
     <button type="button" class="${estado.distancias==="diferentes"?"ativa":""}" onclick="definirDistancias('diferentes')">Distâncias diferentes</button></div>`:""}`;}
window.escolherModelo=id=>{estado.modelo=id;iniciarChaves();};
window.definirOperacao=op=>{estado.operacao=op;iniciarChaves();};
window.definirDistancias=d=>{estado.distancias=d;iniciarChaves();};
function ordemChaves(){const abertura=estado.distancias==="iguais"?[0,1,2]:[0,2,1];
  return estado.operacao==="abrir"?abertura:[...abertura].reverse();}
function iniciarChaves(){estado.modelo=estado.modelo||"faca";estado.operacao=estado.operacao||"abrir";
  estado.distancias=estado.distancias||"iguais";estado.passo=0;
  const m=MODELOS_CHAVE.find(x=>x.id===estado.modelo);controlesChaves();
  if(m.clicavel){estado.abertas=estado.operacao==="abrir"?[false,false,false]:[true,true,true];estado.ordem=ordemChaves();
    $("palco").innerHTML=`<h3>${m.nome} — ${estado.operacao} (distâncias ${estado.distancias})</h3>
    <p>Toque nas três chaves na ordem correta. Manual de Manobras, seção ${m.secao} (ordem: 7.1.1).</p>`+svgChavesClicaveis();
    feedback("Qual é a primeira?",true);}
  else{estado.passos=PASSOS_CHAVE[m.id];
    $("palco").innerHTML=`<h3>${m.nome}</h3><p>Manobra passo a passo — escolha o próximo passo. Manual de Manobras, seção ${m.secao}.</p>`
      +svgChavePasso(m.id,0,estado.passos.length)+`<div class="opcoes" id="opcoes-passo"></div>`;
    renderOpcoesPasso(()=>iniciarChaves());feedback("Qual é o primeiro passo?",true);}}
function renderOpcoesPasso(aoTerminar){const p=estado.passo,passos=estado.passos;
  if(p>=passos.length){feedback("✅ Manobra completa, na sequência segura do manual!",true);
    $("opcoes-passo").innerHTML=`<button type="button" onclick="iniciarChaves()">Jogar de novo</button>`;return;}
  const opcoes=embaralhar([passos[p],passos[(p+1)%passos.length],passos[(p+2)%passos.length]]);
  $("opcoes-passo").innerHTML=opcoes.map(o=>`<button type="button" onclick="escolherPasso(this,'${o.replace(/'/g,"\\'")}')">${o}</button>`).join("");
  estado.aoTerminar=aoTerminar;}
window.escolherPasso=(btn,texto)=>{const certa=estado.passos[estado.passo];
  if(texto===certa){btn.classList.add("certa");pontuar(true,"Passo: "+texto);estado.passo++;
    const palcoSvg=$("palco").querySelector("svg");
    if(palcoSvg&&estado.modelo&&PASSOS_CHAVE[estado.modelo])palcoSvg.outerHTML=svgChavePasso(estado.modelo,estado.passo,estado.passos.length);
    if(estado.passo>=estado.passos.length){renderOpcoesPasso(estado.aoTerminar);}
    else{feedback("✅ Passo certo! E agora?",true);renderOpcoesPasso(estado.aoTerminar);}}
  else{btn.classList.add("errada");pontuar(false,"Passo fora de ordem");
    feedback("❌ Não é esse passo agora. Pense na sequência segura: conferir limites → bloquear/desenergizar → manobrar → placa de interdição e COI.",false);}};
window.tocarChave=i=>{const nomes=["longe do poste","meio","perto do poste"];
  if(i===estado.ordem[estado.passo]){estado.abertas[i]=estado.operacao==="abrir";estado.passo++;
    pontuar(true,`${estado.operacao} chave ${nomes[i]}`);
    const m=MODELOS_CHAVE.find(x=>x.id===estado.modelo);
    $("palco").innerHTML=`<h3>${m.nome} — ${estado.operacao} (distâncias ${estado.distancias})</h3>`+svgChavesClicaveis();
    if(estado.passo===3)feedback(`✅ Manobra completa! Ordem: ${estado.ordem.map(j=>nomes[j]).join(" → ")} (seção 7.1.1). <button type="button" onclick="iniciarChaves()">Jogar de novo</button>`,true);
    else feedback("✅ Certa! Qual é a próxima?",true);}
  else{pontuar(false,"Chave fora de ordem");
    feedback(estado.distancias==="iguais"
      ?"❌ Fora de ordem. Distâncias iguais, ao abrir: primeiro a mais distante do poste, depois a do meio, por último a mais perto (7.1.1). Ao fechar, ordem inversa."
      :"❌ Fora de ordem. Distâncias diferentes, ao abrir: primeiro a mais próxima da chave do meio, depois a mais distante da do meio, por último a do meio (7.1.1). Ao fechar, ordem inversa.",false);}};

/* ============================================================
   JOGO — TROCA DE TRANSFORMADOR (92483 · 7.19)
   ============================================================ */
const PASSOS_TRAFO=["Elaborar a APR, sinalizar e delimitar a área de trabalho",
 "Comunicar o COI e desenergizar (abrir as chaves)",
 "Detectar ausência de tensão e instalar o aterramento temporário",
 "Desconectar jumpers da AT e cabos de saída da BT",
 "Içar com talha de corrente e retirar o transformador avariado",
 "Instalar o transformador novo e conferir o TAP",
 "Conectar AT e BT, reapertar conexões",
 "Retirar o aterramento, fechar as chaves e testar a tensão"];
function svgTrafo(passo){
  const altura=passo>=5?150:passo>=4?205:150;
  return `<svg viewBox="0 0 400 330" width="100%"><rect width="400" height="330" fill="#e0f2fe"/>
  <rect y="300" width="400" height="30" fill="#86efac"/>${posteSVG(200,40,304)}
  <rect x="62" y="72" width="276" height="14" fill="#92400e" stroke="#451a03"/>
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
function iniciarTrafo(){estado={passo:0,passos:PASSOS_TRAFO,modelo:null};
  $("jogo-controles").innerHTML="";
  $("palco").innerHTML=`<h3>Troca de transformador — passo a passo</h3>
  <p>Escolha o próximo passo na sequência segura (manual 92483, seção 7.19).</p>`
   +svgTrafo(0)+`<div class="opcoes" id="opcoes-passo"></div>`;
  renderOpcoesPassoTrafo();feedback("Qual é o primeiro passo?",true);}
function renderOpcoesPassoTrafo(){const p=estado.passo;
  if(p>=PASSOS_TRAFO.length){$("palco").querySelector("svg").outerHTML=svgTrafo(8);
    feedback("✅ Transformador trocado e rede reenergizada, na sequência do manual!",true);
    $("opcoes-passo").innerHTML=`<button type="button" onclick="iniciarTrafo()">Jogar de novo</button>`;return;}
  const opcoes=embaralhar([PASSOS_TRAFO[p],PASSOS_TRAFO[(p+2)%8],PASSOS_TRAFO[(p+5)%8]]);
  $("opcoes-passo").innerHTML=opcoes.map(o=>`<button type="button" onclick="escolherPassoTrafo(this,'${o.replace(/'/g,"\\'")}')">${o}</button>`).join("");}
window.escolherPassoTrafo=(btn,texto)=>{if(texto===PASSOS_TRAFO[estado.passo]){btn.classList.add("certa");
    pontuar(true,"Trafo: "+texto);estado.passo++;
    $("palco").querySelector("svg").outerHTML=svgTrafo(estado.passo);
    if(estado.passo<8)feedback("✅ Passo certo! E agora?",true);renderOpcoesPassoTrafo();}
  else{btn.classList.add("errada");pontuar(false,"Trafo fora de ordem");
    feedback("❌ Não é esse passo agora. Sequência segura: APR → desenergizar → aterrar → desconectar → içar → instalar/TAP → conectar → retirar aterramento e testar.",false);}};

/* ============================================================
   JOGO — RECONHECER ESTRUTURAS (galeria + quiz)
   ============================================================ */
let submodoEstruturas="quiz";
window.definirSubmodoEstruturas=s=>{submodoEstruturas=s;iniciarEstruturas();};
function iniciarEstruturas(){
  $("jogo-controles").innerHTML=`<div class="opcoes">
    <button type="button" class="${submodoEstruturas==="quiz"?"ativa":""}" onclick="definirSubmodoEstruturas('quiz')">🎯 Quiz</button>
    <button type="button" class="${submodoEstruturas==="galeria"?"ativa":""}" onclick="definirSubmodoEstruturas('galeria')">🖼️ Galeria N/M/B/T/U</button></div>`;
  if(submodoEstruturas==="galeria"){
    $("palco").innerHTML=`<h3>Galeria de estruturas básicas (manual 92473 · 6.5)</h3>
    <p>Vista frontal + vista de cima, com cotas. 1 tangente · 2 ângulo · 3 encabeçamento simples · 4 duplo.</p>
    <div class="galeria-estruturas">${ESTRUTURAS.map(([f,t])=>`<figure class="estrutura-card">${svgEstrutura(f,t,true)}
      <figcaption><b>${f}${t}</b> — ${FAMILIAS[f]} · ${TIPOS[t]}</figcaption></figure>`).join("")}</div>`;
    feedback("Estude a galeria e depois volte ao quiz!",true);return;}
  quizEstrutura();}
function quizEstrutura(){const [fam,tipo]=ESTRUTURAS[Math.floor(Math.random()*ESTRUTURAS.length)];
  estado={resposta:fam+tipo,fam,tipo};
  const outras=embaralhar(ESTRUTURAS.filter(([f,t])=>f+t!==fam+tipo)).slice(0,3).map(([f,t])=>f+t);
  const opcoes=embaralhar([fam+tipo,...outras]);
  $("palco").innerHTML=`<h3>Que estrutura é esta?</h3><p>Observe cruzeta, posição do poste, isoladores e condutores (frontal + vista de cima).</p>`
   +svgEstrutura(fam,tipo,false)
   +`<div class="opcoes">${opcoes.map(o=>`<button type="button" onclick="responderEstrutura(this,'${o}')">${o}</button>`).join("")}</div>`;
  feedback("N normal · M meio-beco · B beco · T central elevada · U sem cruzeta · TE aço 2,80 m",true);}
window.responderEstrutura=(btn,o)=>{if(o===estado.resposta){btn.classList.add("certa");
    pontuar(true,"Estrutura "+o);
    feedback(`✅ É a <b>${o}</b> — ${FAMILIAS[estado.fam]} · ${TIPOS[estado.tipo]} (manual 92473, seção 6.5).`,true);
    setTimeout(quizEstrutura,1400);}
  else{btn.classList.add("errada");pontuar(false,"Estrutura errada ("+o+")");
    feedback(`❌ Era <b>${estado.resposta}</b> — ${FAMILIAS[estado.fam]} · ${TIPOS[estado.tipo]}. Dica: poste no centro=N, deslocado=M, na extremidade=B, fase central alta=T, sem cruzeta=U; 1 tangente, 2 ângulo, 3 encabeçamento simples, 4 duplo.`,false);}};

/* ============================================================
   JOGO — modos e início
   ============================================================ */
function ativarModo(modo){modoAtual=modo;
  document.querySelectorAll(".modo-jogo").forEach(b=>b.classList.toggle("ativa",b.dataset.modo===modo));
  if(modo==="chaves"){estado={modelo:estado.modelo||"faca",operacao:"abrir",distancias:"iguais"};iniciarChaves();}
  else if(modo==="trafo")iniciarTrafo();
  else iniciarEstruturas();}
document.querySelectorAll(".modo-jogo").forEach(b=>b.addEventListener("click",()=>ativarModo(b.dataset.modo)));
if($("btn-reiniciar-jogo"))$("btn-reiniciar-jogo").addEventListener("click",()=>{
  pontos=0;sequencia=0;historicoJogo=[];salvarPlacar();ativarModo(modoAtual);
  feedback("Placar zerado. Bom treino! ⚡",true);});

/* ---------- Início ---------- */
iniciarIntro();
ativarAba("biblioteca");
renderFiltros();renderBiblioteca();
renderSugeridas();renderHistoricoPerguntas();
salvarPlacar();ativarModo("chaves");
