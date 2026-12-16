let introFechada=false;function fecharIntro(){if(introFechada)return;introFechada=true;const i=document.getElementById('intro');if(!i)return;i.style.opacity=0;setTimeout(()=>i.remove(),750)}
document.getElementById('pular-intro').addEventListener('click',fecharIntro);
setTimeout(fecharIntro,window.matchMedia('(prefers-reduced-motion: reduce)').matches?900:6000);
let pontos=0;const $=id=>document.getElementById(id);
function render(f=''){ $('lista').innerHTML=window.MANUAIS.map(m=>{const caps=m.capitulos.filter(c=>(m.titulo+c.join(' ')).toLowerCase().includes(f.toLowerCase()));if(f&&!caps.length)return'';return `<div class="card"><h3>${m.titulo}</h3><p>${m.resumo}</p><ul>${caps.map(c=>`<li><b>${c[0]}</b> — ${c[1]}</li>`).join('')}</ul><a href="${m.url}" target="_blank" rel="noopener">Abrir PDF original ↗</a></div>`}).join('')||'<p>Nada encontrado.</p>'}
$('busca').oninput=e=>render(e.target.value);render();
function perguntar(){const q=$('pergunta').value.toLowerCase();const hit=window.PERGUNTAS.map(p=>({p,s:p.q.split(' ').filter(w=>q.includes(w)).length})).sort((a,b)=>b.s-a.s)[0];
$('resposta').innerHTML=hit&&hit.s?`<div class="card">${hit.p.a}<br><small>Fonte: manual ${hit.p.s}</small></div>`:'<div class="card">Não achei nos resumos indexados. Busque na biblioteca acima ou abra o PDF original.</div>'}
// ---- Desenhos SVG (poste/cruzeta/isoladores/chaves, fiéis ao manual) ----
function poste(x=200){return `<rect x="${x-9}" y="70" width="18" height="270" fill="#9ca3af" stroke="#4b5563"/><rect x="${x-13}" y="330" width="26" height="12" fill="#6b7280"/>`}
function cruzeta(cx,cy=95,w=260){return `<rect x="${cx-w/2}" y="${cy}" width="${w}" height="14" fill="#92400e" stroke="#451a03"/><line x1="${cx}" y1="${cy+55}" x2="${cx-w/2+25}" y2="${cy+14}" stroke="#374151" stroke-width="5"/><line x1="${cx}" y1="${cy+55}" x2="${cx+w/2-25}" y2="${cy+14}" stroke="#374151" stroke-width="5"/>`}
function isolPino(x,y=95){return `<rect x="${x-3}" y="${y-18}" width="6" height="18" fill="#374151"/><ellipse cx="${x}" cy="${y-24}" rx="11" ry="7" fill="#7c2d12"/><ellipse cx="${x}" cy="${y-32}" rx="8" ry="6" fill="#9a3412"/>`}
function ancora(x,y=102){return `<g stroke="#1f2937" fill="#065f46">${[0,1,2,3].map(i=>`<ellipse cx="${x+i*13}" cy="${y}" rx="7" ry="10"/>`).join('')}</g>`}
function svgEstrutura(fam,tipo){ // fam N/M/B/T/U ; tipo 1 tangente 2 ângulo 3 encab.simples 4 encab.duplo
 const px=fam==='B'?95:fam==='M'?160:200; let s=`<svg viewBox="0 0 400 360" width="100%">`;
 s+=`<rect width="400" height="360" fill="#e0f2fe"/><rect y="338" width="400" height="22" fill="#86efac"/>`+poste(px);
 if(fam==='U'){s+=`<rect x="${px-6}" y="45" width="12" height="70" fill="#6b7280"/>`+[70,200,330].map(x=>isolPino(x,80)).join('')}
 else{s+=cruzeta(fam==='B'?200:200);const xs=fam==='B'?[110,200,290]:fam==='T'?[95,200,305]:[105,200,295];
  s+=xs.map((x,i)=>isolPino(x,fam==='T'&&i===1?70:95)).join('');
  if(fam==='T')s+=`<rect x="194" y="70" width="12" height="35" fill="#6b7280"/>`;}
 if(tipo===1)s+=[105,200,295].map(x=>`<path d="M0 ${x===200?62:72} H400" stroke="#111" fill="none"/>`).join('');
 if(tipo===2)s+=cruzeta(200,125)+[105,200,295].map(x=>`<path d="M0 72 L${x} 72 L400 130" stroke="#111" fill="none"/>`).join('');
 if(tipo===3)s+=ancora(300)+`<path d="M0 72 H300 M340 102 Q360 150 330 200" stroke="#111" fill="none"/><line x1="${px}" y1="180" x2="330" y2="338" stroke="#374151" stroke-width="4"/>`;
 if(tipo===4)s+=ancora(45)+ancora(300)+`<path d="M0 102 H45 M95 102 Q200 160 300 102 M355 102 H400" stroke="#111" fill="none"/>`;
 s+=`<circle cx="${px}" cy="250" r="14" fill="#facc15"/><text x="${px}" y="255" text-anchor="middle" font-size="11" font-weight="bold">?</text></svg>`;return s}
function svgChaves(abertas){const xs=[90,200,310];return `<svg viewBox="0 0 400 360" width="100%"><rect width="400" height="360" fill="#e0f2fe"/><rect y="338" width="400" height="22" fill="#86efac"/>${poste(200)}${cruzeta(200)}
${xs.map((x,i)=>`<g onclick="tocarChave(${i})" style="cursor:pointer"><rect x="${x-26}" y="118" width="52" height="70" fill="transparent"/><line x1="${x}" y1="70" x2="${x}" y2="125" stroke="#111"/><circle cx="${x}" cy="128" r="7" fill="#b45309"/><line x1="${x}" y1="128" x2="${abertas[i]?x+38:x}" y2="${abertas[i]?160:182}" stroke="#d97706" stroke-width="7" stroke-linecap="round"/><circle cx="${x}" cy="188" r="7" fill="#b45309"/><line x1="${x}" y1="188" x2="${x}" y2="235" stroke="#111"/><text x="${x}" y="255" text-anchor="middle" font-size="12">${['longe do poste','meio','perto do poste'][i]}</text></g>`).join('')}</svg>`}
// ---- Jogo ----
let estado={};
function fb(t,ok){$('feedback').innerHTML=`<div class="card" style="border-color:${ok?'#22c55e':'#ef4444'}">${t}</div>`;$('pontos').textContent=pontos}
function modo(m){ if(m==='chaves'){estado={abertas:[false,false,false],ordem:[0,1,2],passo:0};$('palco').innerHTML=`<h3>Abertura de chave faca — distâncias iguais</h3><p>Toque nas chaves na ordem do manual (seção 7.1.1).</p>`+svgChaves(estado.abertas);fb('Qual abre primeiro?',true)}
 if(m==='trafo'){estado={passo:0};trafo()}
 if(m==='estruturas'){quiz()} }
window.tocarChave=i=>{const certa=estado.ordem[estado.passo];if(i===certa){estado.abertas[i]=true;estado.passo++;pontos+=100;$('palco').innerHTML=`<h3>Abertura de chave faca — distâncias iguais</h3>`+svgChaves(estado.abertas);fb(estado.passo===3?'✅ Manobra completa! Ordem: longe do poste → meio → perto do poste (7.1.1).':'✅ Certa! Próxima.',true)}else{pontos=Math.max(0,pontos-30);fb('❌ Fora de ordem. Com distâncias iguais: primeiro a mais distante do poste, depois a do meio, por último a mais perto (7.1.1).',false)}};
const PASSOS_TRAFO=['Elaborar APR, sinalizar e delimitar a área','Comunicar o COI e desenergizar (abrir chaves)','Detectar ausência de tensão e aterrar','Desconectar jumpers e cabos de saída (BT)','Içar com talha de corrente e retirar o transformador','Instalar o novo, conectar AT/BT e conferir TAP','Retirar aterramento, fechar chaves e testar'];
function trafo(){const p=estado.passo;if(p>=PASSOS_TRAFO.length){$('palco').innerHTML='<h3>✅ Transformador trocado!</h3>';return}
 const opcoes=[PASSOS_TRAFO[p],PASSOS_TRAFO[(p+2)%PASSOS_TRAFO.length],PASSOS_TRAFO[(p+4)%PASSOS_TRAFO.length]].sort(()=>Math.random()-.5);
 $('palco').innerHTML=`<h3>Troca de transformador — passo ${p+1}/${PASSOS_TRAFO.length}</h3><p>Qual é o próximo passo? (manual 92483, seção 7.19)</p>`+opcoes.map(o=>`<button onclick="passoTrafo('${o.replace(/'/g,"\\'")}')">${o}</button>`).join('<br>')}
window.passoTrafo=o=>{if(o===PASSOS_TRAFO[estado.passo]){pontos+=100;estado.passo++;fb('✅ Passo certo!',true);trafo()}else{pontos=Math.max(0,pontos-30);fb('❌ Não é esse passo agora. Pense na sequência segura: desenergizar → aterrar → desconectar → içar → instalar → religar.',false)}};
function quiz(){const fams=['N','M','B','T','U'],fam=fams[Math.floor(Math.random()*5)],tipo=1+Math.floor(Math.random()*4);estado={resposta:fam+tipo};
 const ops=[fam+tipo,...fams.filter(f=>f!==fam).slice(0,3).map(f=>f+tipo)].sort(()=>Math.random()-.5);
 $('palco').innerHTML=`<h3>Que estrutura é esta?</h3>`+svgEstrutura(fam,tipo)+ops.map(o=>`<button onclick="respEstrutura('${o}')">${o}</button>`).join('')}
window.respEstrutura=o=>{if(o===estado.resposta){pontos+=100;fb(`✅ É a ${o}!`,true);setTimeout(quiz,900)}else{pontos=Math.max(0,pontos-30);fb(`❌ Era ${estado.resposta}. N=normal, M=meio-beco, B=beco, T=central elevada, U=sem cruzeta; 1 tangente, 2 ângulo, 3 encabeçamento simples, 4 duplo.`,false)}};
modo('chaves');
