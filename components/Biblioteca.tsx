"use client";
// @ts-nocheck
// Biblioteca CPFL e Jogo de Estruturas — SENAI · created by Guilherme Ortiz · turma 2026
// Next.js (App Router) espelhando a página Muse. Dados expansíveis em dados/manuais.ts
import { useEffect, useMemo, useRef, useState } from "react";
import { MANUAIS, PERGUNTAS } from "../dados/manuais";
import {
  INTROS, MODELOS_CHAVE, PASSOS_CHAVE, PASSOS_TRAFO, ESTRUTURAS, FAMILIAS, TIPOS,
  desenhoChave, posteSVG, svgChavePasso, svgEstrutura, svgTrafo, LEGADAS, PASSOS_DETALHE,
} from "../lib/desenhos";

const norm = (s = "") => s.toString().normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const embaralhar = <T,>(a: T[]) => a.map(v => [Math.random(), v] as const).sort((x, y) => x[0] - y[0]).map(v => v[1]);
const Svg = ({ html }: { html: string }) => <div dangerouslySetInnerHTML={{ __html: html }} />;

type Feedback = { html: string; ok: boolean } | null;

export default function Biblioteca() {
  const [aba, setAba] = useState("biblioteca");
  // Intro já nasce visível no HTML inicial (animação desde o primeiro instante,
  // sem tela parada nem flash do site); a cena sorteada entra no efeito abaixo.
  const [intro, setIntro] = useState<{ legenda: string; svg: string } | null>({ legenda: "Energia restabelecida ⚡", svg: "" });
  const [introSaindo, setIntroSaindo] = useState(false);
  const [pontos, setPontos] = useState(0);
  const [sequencia, setSequencia] = useState(0);
  const [historicoJogo, setHistoricoJogo] = useState<any[]>([]);
  const [feedback, setFeedback] = useState<Feedback>(null);
  const timerIntro = useRef<any>(null);

  useEffect(() => {
    setPontos(+(localStorage.getItem("cpfl-pontos") || 0));
    setSequencia(+(localStorage.getItem("cpfl-sequencia") || 0));
    setHistoricoJogo(JSON.parse(localStorage.getItem("cpfl-historico-jogo") || "[]"));
    const ultima = localStorage.getItem("cpfl-ultima-intro");
    const opcoes = INTROS.filter((c: any) => c.id !== ultima);
    const sorteio = window.crypto?.getRandomValues ? window.crypto.getRandomValues(new Uint32Array(1))[0] / 4294967296 : Math.random();
    const cena = opcoes[Math.floor(sorteio * opcoes.length)] || INTROS[0];
    localStorage.setItem("cpfl-ultima-intro", cena.id);
    setIntro({ legenda: cena.legenda, svg: cena.svg() });
    const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Cena animada logo de início, junto do SENAI/créditos: ~5s no total, igual à página Muse,
    // sem botões — a intro abre sozinha ao fim da animação.
    timerIntro.current = setTimeout(fecharIntro, reduzido ? 900 : 6000);
    return () => clearTimeout(timerIntro.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  function fecharIntro() {
    clearTimeout(timerIntro.current); setIntroSaindo(true);
    setTimeout(() => setIntro(null), 750);
  }
  function pontuar(ok: boolean, texto: string, ptsExplicito?: number) {
    const pts = ptsExplicito ?? (ok ? 100 : -30);
    setPontos(p => { const v = Math.max(0, p + pts); localStorage.setItem("cpfl-pontos", String(v)); return v; });
    setSequencia(s => { const v = ok ? s + 1 : 0; localStorage.setItem("cpfl-sequencia", String(v)); return v; });
    setHistoricoJogo(h => { const v = [{ ok, texto, pts }, ...h].slice(0, 30); localStorage.setItem("cpfl-historico-jogo", JSON.stringify(v)); return v; });
  }

  /* ---------- Biblioteca ---------- */
  const [busca, setBusca] = useState("");
  const [filtro, setFiltro] = useState("todos");
  const termo = norm(busca);
  const manuaisVisiveis = MANUAIS.filter(m => filtro === "todos" || String(m.id) === filtro)
    .map(m => ({ m, caps: m.capitulos.filter(c => !termo || norm(m.titulo + " " + m.resumo + " " + c[0] + " " + c[1]).includes(termo)) }))
    .filter(({ m, caps }) => !termo || caps.length || norm(m.titulo + " " + m.resumo).includes(termo));

  /* ---------- Perguntar ---------- */
  const [pergunta, setPergunta] = useState("");
  const [resposta, setResposta] = useState<string>("");
  const [histPerguntas, setHistPerguntas] = useState<string[]>([]);
  const sugeridas = useMemo(() => embaralhar(PERGUNTAS.filter(p => p.titulo)).slice(0, 6), []);
  useEffect(() => { setHistPerguntas(JSON.parse(localStorage.getItem("cpfl-historico-perguntas") || "[]")); }, []);
  function perguntar(texto?: string) {
    const bruto = (texto ?? pergunta).trim(); if (!bruto) return;
    setPergunta(bruto);
    const q = norm(bruto); const palavras = q.split(/[^a-z0-9]+/).filter(w => w.length > 2);
    const hit = PERGUNTAS.map(p => {
      let s = 0; norm(p.q).split(/\s+/).forEach(k => { if (q.includes(k)) s += k.length > 4 ? 3 : 2; });
      palavras.forEach(w => { if (norm(p.titulo + " " + p.a).includes(w)) s += 1; });
      return { p, s };
    }).sort((a, b) => b.s - a.s)[0];
    const hist = [bruto, ...histPerguntas].slice(0, 12);
    setHistPerguntas(hist); localStorage.setItem("cpfl-historico-perguntas", JSON.stringify(hist));
    if (hit && hit.s >= 3) setResposta(`<div class="resposta-card"><p>${hit.p.a}</p><p class="fonte">📖 Fonte: manual ${hit.p.s} — confira sempre o PDF original antes de executar em campo.</p></div>`);
    else {
      const caps: string[] = [];
      MANUAIS.forEach(m => m.capitulos.forEach(c => { if (palavras.some(w => norm(c[1]).includes(w))) caps.push(`<li><b>${m.titulo}</b> · seção ${c[0]} — ${c[1]}</li>`); }));
      setResposta(`<div class="resposta-card"><p>Não achei uma resposta direta nos resumos indexados.${caps.length ? ` Capítulos relacionados:</p><ul>${caps.slice(0, 5).join("")}</ul>` : " Tente buscar na Biblioteca ou abra o PDF original do manual.</p>"}</div>`);
    }
  }

  /* ---------- Jogo ---------- */
  const [modo, setModo] = useState("chaves");
  const [telaJogo, setTelaJogo] = useState("modos"); // modos | modelos | config | jogando | trafo | estruturas
  const [modelo, setModelo] = useState("faca");
  const [operacao, setOperacao] = useState("abrir");
  const [distancias, setDistancias] = useState("iguais");
  const [abertas, setAbertas] = useState<boolean[]>([false, false, false]);
  const [passo, setPasso] = useState(0);
  const [opcoesPasso, setOpcoesPasso] = useState<string[]>([]);
  const [erradas, setErradas] = useState<string[]>([]);
  const [subEstruturas, setSubEstruturas] = useState("quiz");
  const [quiz, setQuiz] = useState<any>(null);
  const [rodada, setRodada] = useState<any>(null); // {fila, indice, pontos, acertos} — 10 desenhos, máx. 1000 pts
  const modeloAtual: any = MODELOS_CHAVE.find((x: any) => x.id === modelo);
  const ordem = useMemo(() => {
    if (operacao === "abrir") return distancias === "iguais" ? [2, 1, 0] : [0, 2, 1];
    return distancias === "iguais" ? [0, 1, 2] : [1, 2, 0];
  }, [distancias, operacao]);
  const passosAtuais: string[] = modo === "trafo" ? PASSOS_TRAFO : ((PASSOS_CHAVE as any)[modelo] || []);
  const detalheAtual: any = ((PASSOS_DETALHE as any)[modo === "trafo" ? "trafo" : modelo] || [])[passo];

  function prepararOpcoes(p: number, passos: string[]) {
    if (p >= passos.length) { setOpcoesPasso([]); return; }
    const salto = modo === "trafo" ? [2, 5] : [1, 2];
    setOpcoesPasso(embaralhar([passos[p], passos[(p + salto[0]) % passos.length], passos[(p + salto[1]) % passos.length]]));
  }
  function iniciarChaves(m = modelo, op = operacao, d = distancias) {
    setModelo(m); setOperacao(op); setDistancias(d); setPasso(0); setErradas([]);
    const mod = MODELOS_CHAVE.find((x: any) => x.id === m);
    if (mod?.clicavel) {
      setAbertas(op === "abrir" ? [false, false, false] : [true, true, true]);
      setFeedback({ html: "Qual é a primeira?", ok: true });
    } else {
      prepararOpcoes(0, (PASSOS_CHAVE as any)[m]);
      setFeedback({ html: "Qual é o primeiro passo?", ok: true });
    }
  }
  function iniciarTrafo() { setPasso(0); setErradas([]); prepararOpcoes(0, PASSOS_TRAFO); setFeedback({ html: "Qual é o primeiro passo?", ok: true }); }
  function montarDesenho([fam, tipo]: any) {
    const outras = embaralhar(ESTRUTURAS.filter(([f, t]: any) => f + t !== fam + tipo)).slice(0, 3).map(([f, t]: any) => f + t);
    setQuiz({ fam, tipo, resposta: fam + tipo, opcoes: embaralhar([fam + tipo, ...outras]) });
    setErradas([]);
  }
  function novoQuiz() { // nova rodada: 10 desenhos sorteados, máx. 1000 pontos (100 por desenho)
    const fila = embaralhar([...ESTRUTURAS]).slice(0, 10);
    setRodada({ fila, indice: 0, pontos: 0, acertos: 0, fim: false });
    montarDesenho(fila[0]);
    setFeedback({ html: "Rodada de 10 desenhos · vale até 1000 pontos. N normal · M meio-beco · B beco · T central elevada · U sem cruzeta · TE aço 2,80 m", ok: true });
  }
  function ativarModo(m: string) {
    setModo(m); setFeedback(null);
    if (m === "chaves") setTelaJogo("modelos");
    else if (m === "trafo") { iniciarTrafo(); setTelaJogo("trafo"); }
    else { setTelaJogo("estruturas"); if (subEstruturas === "quiz") novoQuiz(); }
  }
  function escolherModelo(id: string) {
    const mod = MODELOS_CHAVE.find((x: any) => x.id === id);
    setFeedback(null);
    if (mod?.clicavel) { setModelo(id); setTelaJogo("config"); }
    else { iniciarChaves(id, "abrir", "iguais"); setTelaJogo("jogando"); }
  }
  useEffect(() => { iniciarChaves("faca", "abrir", "iguais"); /* eslint-disable-next-line */ }, []);

  function tocarChave(i: number) {
    const nomes = ["perto do poste", "meio", "longe do poste"];
    if (passo >= 3) return;
    if (i === ordem[passo]) {
      const novas = [...abertas]; novas[i] = operacao === "abrir"; setAbertas(novas);
      const p = passo + 1; setPasso(p); pontuar(true, `${operacao} chave ${nomes[i]}`, erradas.length ? 40 : 100); setErradas([]);
      setFeedback(p === 3
        ? { html: `✅ Manobra completa! Ordem: ${ordem.map(j => nomes[j]).join(" → ")} (seção 7.1.1).`, ok: true }
        : { html: "✅ Certa! Qual é a próxima?", ok: true });
    } else {
      setErradas(e => [...e, String(i)]); pontuar(false, "Chave fora de ordem");
      setFeedback({ html: distancias === "iguais"
        ? "❌ Fora de ordem. Distâncias iguais, ao abrir: primeiro a mais distante do poste, depois a do meio, por último a mais perto (7.1.1). Ao fechar, ordem inversa."
        : "❌ Fora de ordem. Distâncias diferentes, ao abrir: primeiro a mais próxima da chave do meio, depois a mais distante da do meio, por último a do meio (7.1.1). Ao fechar, ordem inversa.", ok: false });
    }
  }
  function escolherPasso(texto: string) {
    if (texto === passosAtuais[passo]) {
      pontuar(true, "Passo: " + texto, erradas.length ? 40 : 100);
      const p = passo + 1; setPasso(p); setErradas([]);
      const porque = detalheAtual ? `<br/><small>Por quê: ${detalheAtual.porque}</small>` : "";
      if (p >= passosAtuais.length) { setOpcoesPasso([]); setFeedback({ html: (modo === "trafo" ? "✅ Transformador trocado e rede reenergizada, na sequência do manual!" : "✅ Manobra completa, na sequência segura do manual!") + porque, ok: true }); }
      else { prepararOpcoes(p, passosAtuais); setFeedback({ html: "✅ Passo certo!" + porque, ok: true }); }
    } else {
      setErradas(e => [...e, texto]); pontuar(false, "Passo fora de ordem");
      setFeedback({ html: modo === "trafo"
        ? "❌ Não é esse passo agora. Sequência segura: APR → desenergizar → aterrar → desconectar → içar → instalar/TAP → conectar → retirar aterramento e testar."
        : "❌ Não é esse passo agora. Pense na sequência segura: conferir limites → bloquear/desenergizar → manobrar → placa de interdição e COI.", ok: false });
    }
  }
  function responderEstrutura(o: string) {
    if (!quiz) return;
    if (o === quiz.resposta) {
      const pts = erradas.length ? 40 : 100;
      pontuar(true, "Estrutura " + o, pts);
      const r = rodada ? { ...rodada, pontos: rodada.pontos + pts, acertos: rodada.acertos + (erradas.length ? 0 : 1) } : null;
      if (r && r.indice + 1 >= r.fila.length) {
        r.fim = true; setRodada(r);
        setFeedback({ html: `🏁 Fim da rodada! <b>${r.pontos} de 1000 pontos</b> · ${r.acertos} de 10 desenhos de primeira. Última: <b>${o}</b> — ${(FAMILIAS as any)[quiz.fam]} · ${(TIPOS as any)[quiz.tipo]} (manual 92473, seção 6.5).`, ok: true });
      } else {
        if (r) { r.indice += 1; setRodada(r); }
        setFeedback({ html: `✅ É a <b>${o}</b> — ${(FAMILIAS as any)[quiz.fam]} · ${(TIPOS as any)[quiz.tipo]} (manual 92473, seção 6.5). Rodada: <b>${r ? r.pontos : pts}/1000</b>.`, ok: true });
        setTimeout(() => { if (r) montarDesenho(r.fila[r.indice]); }, 1400);
      }
    } else {
      setErradas(e => [...e, o]); pontuar(false, "Estrutura errada (" + o + ")");
      setFeedback({ html: `❌ Era <b>${quiz.resposta}</b> — ${(FAMILIAS as any)[quiz.fam]} · ${(TIPOS as any)[quiz.tipo]}. Dica: poste no centro=N, deslocado=M, na extremidade=B, fase central alta=T, sem cruzeta=U; 1 tangente, 2 ângulo, 3 encabeçamento simples, 4 duplo.`, ok: false });
    }
  }
  const svgChaves = () => {
    const xs = distancias === "iguais" ? [78, 178, 278] : [56, 146, 282];
    const rotulos = ["perto do poste", "meio", "longe do poste"];
    return `<svg viewBox="0 0 400 372" width="100%"><rect width="400" height="372" rx="14" fill="#f7f7f5"/>
    <rect y="336" width="400" height="36" fill="#e5e7eb"/>${posteSVG(344,58,340)}
    <rect x="34" y="96" width="330" height="11" fill="#8a9478" stroke="#5f6b52"/>
    <text x="10" y="18" font-size="9" letter-spacing="1" fill="#8a939c">VISTA FRONTAL</text>
    <line x1="344" y1="154" x2="60" y2="111" stroke="#374151" stroke-width="5"/>
    <path d="M0 66 H400" stroke="#111827" stroke-width="2.5"/>
    ${xs.map((x, i) => `<g class="clicavel" data-chave="${i}"><rect x="${x - 34}" y="44" width="76" height="212" fill="transparent"/>${desenhoChave(modelo, x, abertas[i])}
      <text x="${x}" y="262" text-anchor="middle" font-size="11" font-weight="bold" fill="#334155">${rotulos[i]}</text>
      <text x="${x}" y="278" text-anchor="middle" font-size="10" fill="${abertas[i] ? "#dc2626" : "#16a34a"}">${abertas[i] ? "ABERTA" : "FECHADA"}</text></g>`).join("")}
    <text x="200" y="316" text-anchor="middle" font-size="11" fill="#475569">distâncias ${distancias} · toque nas chaves na ordem do manual</text></svg>`;
  };

  return (
    <>
      {intro && (
        <div id="intro" className={introSaindo ? "saindo" : ""}>
          <svg className="intro-condutores" viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden="true">
            <path className="condutor condutor-ambar intro-corrente" d="M0 26 Q 250 74 500 34 T 1000 26" fill="none" />
            <path className="condutor condutor-azul intro-corrente corrente-2" d="M0 52 Q 250 98 500 60 T 1000 52" fill="none" />
            <path className="condutor condutor-fina" d="M0 80 Q 250 118 500 88 T 1000 80" fill="none" />
            <circle className="intro-faisca-ponto" cx="250" cy="52" r="5" />
            <circle className="intro-faisca-ponto ponto-2" cx="520" cy="42" r="4" />
            <circle className="intro-faisca-ponto ponto-3" cx="780" cy="54" r="5" />
          </svg>
          <div className="intro-estrelas" aria-hidden="true">{Array.from({length:26}).map((_,i)=><span key={i} style={{left:`${(i*37)%100}%`,animationDelay:`${(i%9)*0.45}s`,animationDuration:`${3.2+(i%5)*0.7}s`}} />)}</div>
          <div className="intro-conteudo"><div className="intro-topo">
            <div className="intro-selo-senai" role="img" aria-label="SENAI"><span className="senai-texto">SENAI</span></div>
            <div>
              <h1 className="intro-titulo">Biblioteca CPFL e Jogo de Estruturas</h1>
              <p className="intro-credito">created by Guilherme Ortiz</p>
              <p className="intro-turma"><span className="selo-turma">TURMA 2026</span></p>
            </div>
          </div>
          <div id="intro-cena">
            {intro.svg
              ? <Svg html={intro.svg} />
              : <div className="intro-cena-espera" aria-hidden="true"><span>⚡</span></div>}
          </div>
          <p id="intro-legenda">{intro.legenda}</p>
          <div className="intro-barra"><div id="intro-progresso" style={{ animation: "introLoad 6s linear forwards" }} /></div>
</div>
        </div>
      )}

      <header className="topo">
        <div className="marca">
          <strong>⚡ Biblioteca CPFL e Jogo de Estruturas</strong>
          <span className="marca-subtitulo">SENAI · Guilherme Ortiz · Turma 2026</span>
        </div>
        <span id="placar-topo">⭐ {pontos} pts</span>
        <nav className="abas" aria-label="Seções principais">
          {[["biblioteca", "📚", "Biblioteca"], ["perguntar", "💬", "Perguntar"], ["audios", "🎧", "Áudios"], ["jogo", "🎮", "Jogo"]].map(([id, icone, rotulo]) => (
            <button key={id} type="button" className={`aba ${aba === id ? "ativa" : ""}`} data-aba={id} onClick={() => setAba(id)}><span className="aba-icone">{icone}</span><span>{rotulo}</span></button>
          ))}
        </nav>
      </header>

      <main className="conteudo">
        <section id="aba-biblioteca" className={`painel ${aba === "biblioteca" ? "ativa" : ""}`}>
          <h2>📚 Biblioteca de manuais</h2>
          <input id="busca" placeholder="Buscar manual ou capítulo… (ex.: GLV, B3, religação)" value={busca} onChange={e => setBusca(e.target.value)} />
          <div id="filtros-manuais">
            {[{ id: "todos", titulo: "Todos os manuais", icone: "" }, ...MANUAIS].map((m: any) => (
              <button key={m.id} type="button" className={`chip ${filtro === String(m.id) ? "ativa" : ""}`} onClick={() => setFiltro(String(m.id))}>{m.icone ? m.icone + " " : ""}{m.titulo}</button>
            ))}
          </div>
          <p id="resumo-biblioteca">{termo ? `${manuaisVisiveis.reduce((s, x) => s + x.caps.length, 0)} capítulo(s) encontrado(s) para “${busca}”.` : `${MANUAIS.length} manuais · ${MANUAIS.reduce((s, m) => s + m.capitulos.length, 0)} capítulos indexados · toque em um manual para filtrar.`}</p>
          <div id="lista-manuais">
            {manuaisVisiveis.length ? manuaisVisiveis.map(({ m, caps }) => (
              <article key={m.id} className="manual-card" style={{ ["--cor-manual" as any]: m.cor || "#f59e0b" }}>
                <div className="manual-cabecalho"><span className="manual-icone">{m.icone || "📘"}</span>
                  <div><h3>{m.titulo}</h3><small>Manual {m.id} · {m.capitulos.length} capítulos indexados</small></div></div>
                <p>{m.resumo}</p>
                <ul className="capitulos">{caps.map(c => <li key={c[0] + c[1]}><b>{c[0]}</b><span>{c[1]}</span></li>)}</ul>
                <a className="btn-pdf" href={m.url} target="_blank" rel="noopener">Abrir PDF original ↗</a>
              </article>
            )) : <p className="vazio">Nada encontrado. Tente “GLV”, “B3”, “religação” ou “transformador”.</p>}
          </div>
        </section>

        <section id="aba-perguntar" className={`painel ${aba === "perguntar" ? "ativa" : ""}`}>
          <h2>❓ Pergunte à biblioteca</h2>
          <div id="perguntas-sugeridas">
            {sugeridas.map(p => <button key={p.titulo} type="button" className="sugerida" onClick={() => perguntar(p.titulo)}>{p.titulo}</button>)}
          </div>
          <input id="pergunta" placeholder="Ex.: qual a ordem de abertura com distâncias iguais?" value={pergunta}
            onChange={e => setPergunta(e.target.value)} onKeyDown={e => { if (e.key === "Enter") perguntar(); }} />
          <button id="btn-perguntar" type="button" onClick={() => perguntar()}>Perguntar</button>
          <div id="resposta" dangerouslySetInnerHTML={{ __html: resposta }} />
          <div id="historico-perguntas">
            {histPerguntas.length > 0 && <><h4>Perguntas recentes</h4><ul>{histPerguntas.slice(0, 6).map((p, i) => <li key={i}>{p}</li>)}</ul></>}
          </div>
        </section>

        <section id="aba-audios" className={`painel ${aba === "audios" ? "ativa" : ""}`}>
          <h2>🎧 Revisão em áudio</h2>
          <p className="jogo-subtitulo">Prova oral dos manuais CPFL para escutar no caminho, com a seção do manual citada. Revisão de estudo — não substitui o manual nem o procedimento em campo.</p>
          <div className="lista-audios">
            {[
              ["ep1-chaves-e-estruturas.mp3", "Episódio 1 · Chaves e estruturas", "7min09", "Limites de abertura sem DAC, ordem das fases, famílias N, M, B, T e U e teste da medição externa."],
              ["ep2-transformador.mp3", "Episódio 2 · Transformador e redes desenergizadas", "6min47", "Manual 92483: APR, desenergização, aterramento e troca de transformador (seção 7.19)."],
              ["ep3-tarefas-comerciais.mp3", "Episódio 3 · Tarefas técnicas comerciais", "6min16", "Manual 88802: inspeção, ligação, corte, religação, retirada, substituição e triagem."],
              ["ep4-modelos-de-chaves.mp3", "Episódio 4 · Modelos de chaves", "6min02", "Manual 88862: os 8 modelos da seção 7, da faca ao tripolar a óleo."],
              ["ep5-montagem-estruturas.mp3", "Episódio 5 · Montagem de estruturas e afastamentos", "6min40", "Manual 92473: cruzetas, derivações, beco, cruzamento aéreo e afastamentos mínimos."],
            ].map(([arquivo, titulo, duracao, desc]) => (
              <article key={arquivo} className="audio-card">
                <strong>{titulo}</strong>
                <span className="audio-duracao">{duracao}</span>
                <p>{desc}</p>
                <audio controls preload="none" src={`/audios/${arquivo}`} />
              </article>
            ))}
          </div>
        </section>

        <section id="aba-jogo" className={`painel ${aba === "jogo" ? "ativa" : ""}`}>
          {telaJogo === "modos" && <>
            <h2 className="jogo-titulo">Jogo de treinamento</h2>
            <p className="jogo-subtitulo">Errou, o jogo explica a regra com a seção do manual. Pontuação salva no placar. Pontos: <b id="placar">{pontos}</b> · Sequência: <b id="sequencia">{sequencia}</b></p>
            <div className="lista-cards">
              <button type="button" className="card-jogo" onClick={() => ativarModo("chaves")}>
                <span className="card-secao">MANUAL DE MANOBRAS · ATÉ 34,5 kV</span>
                <strong>Abertura e fechamento de chaves</strong>
                <span className="card-desc">Faca, fusível/lâmina, by-pass, GLV, religadora, Omni Rupter, tripolar a óleo e banco de capacitor — na ordem do manual.</span>
              </button>
              <button type="button" className="card-jogo" onClick={() => ativarModo("trafo")}>
                <span className="card-secao">MANUAL 92483 · SEÇÃO 7.19</span>
                <strong>Troca de transformador</strong>
                <span className="card-desc">Passo a passo seguro: APR, desenergizar, aterrar, içar, instalar, conferir o TAP e reenergizar.</span>
              </button>
              <button type="button" className="card-jogo" onClick={() => ativarModo("estruturas")}>
                <span className="card-secao">MANUAL 92473 · SEÇÃO 6.5</span>
                <strong>Reconhecer estruturas</strong>
                <span className="card-desc">Quiz de 10 desenhos e galeria das estruturas N, M, B, T, U e TE, em vista frontal e de cima.</span>
              </button>
            </div>
          </>}

          {telaJogo === "modelos" && <>
            <button type="button" className="voltar" onClick={() => setTelaJogo("modos")}>← Modos de jogo</button>
            <h2 className="jogo-titulo">Abertura e fechamento de chaves</h2>
            <p className="jogo-subtitulo">Manual de manobras até 34,5 kV — escolha o modelo</p>
            <div className="lista-cards">
              {MODELOS_CHAVE.map((x: any) => (
                <button key={x.id} type="button" className="card-jogo" onClick={() => escolherModelo(x.id)}>
                  <span className="card-secao">SEÇÃO&nbsp;&nbsp;{x.secao}</span>
                  <strong>{x.nome}</strong>
                  <span className="card-desc">{x.descricao}</span>
                </button>
              ))}
            </div>
          </>}

          {telaJogo === "config" && <>
            <button type="button" className="voltar" onClick={() => setTelaJogo("modelos")}>← Modelos de chave</button>
            <h2 className="jogo-titulo">{modeloAtual.nome}</h2>
            <p className="jogo-subtitulo">Manual de Manobras, seção {modeloAtual.secao} — escolha a operação e as distâncias</p>
            <div className="lista-cards">
              <button type="button" className="card-jogo" onClick={() => { iniciarChaves(modelo, "abrir", distancias); setTelaJogo("jogando"); }}>
                <span className="card-secao">OPERAÇÃO</span><strong>Abrir</strong>
                <span className="card-desc">Abrir as três chaves na ordem da seção 7.1.1.</span>
              </button>
              <button type="button" className="card-jogo" onClick={() => { iniciarChaves(modelo, "fechar", distancias); setTelaJogo("jogando"); }}>
                <span className="card-secao">OPERAÇÃO</span><strong>Fechar</strong>
                <span className="card-desc">Fechar na ordem inversa da abertura.</span>
              </button>
              <button type="button" className={`card-jogo ${distancias === "iguais" ? "selecionado" : ""}`} onClick={() => setDistancias("iguais")}>
                <span className="card-secao">DISTÂNCIAS</span><strong>Distâncias iguais</strong>
                <span className="card-desc">Ao abrir: longe do poste → meio → perto do poste.</span>
              </button>
              <button type="button" className={`card-jogo ${distancias === "diferentes" ? "selecionado" : ""}`} onClick={() => setDistancias("diferentes")}>
                <span className="card-secao">DISTÂNCIAS</span><strong>Distâncias diferentes</strong>
                <span className="card-desc">Ao abrir: perto do meio → longe do meio → meio.</span>
              </button>
            </div>
          </>}

          {(telaJogo === "jogando" || telaJogo === "trafo" || telaJogo === "estruturas") && <>
            <button type="button" className="voltar" onClick={() => setTelaJogo(telaJogo === "jogando" ? "modelos" : "modos")}>← {telaJogo === "jogando" ? "Modelos de chave" : "Modos de jogo"}</button>
            <div id="palco" className="palco-muse">
            {telaJogo === "jogando" && modo === "chaves" && modeloAtual?.clicavel && <>
              <h2 className="jogo-titulo">{modeloAtual.nome} — {operacao}</h2>
              <p className="jogo-subtitulo">Distâncias {distancias} · toque nas três chaves na ordem correta (seção 7.1.1)</p>
              <div onClick={e => { const g = (e.target as HTMLElement).closest("[data-chave]"); if (g) tocarChave(+(g.getAttribute("data-chave") || 0)); }}>
                <Svg html={svgChaves()} />
              </div>
              {passo >= 3 && <button type="button" className="card-jogo acao" onClick={() => iniciarChaves()}>Jogar de novo</button>}
            </>}
            {telaJogo === "jogando" && modo === "chaves" && !modeloAtual?.clicavel && <>
              <h2 className="jogo-titulo">{modeloAtual.nome}</h2>
              <p className="jogo-subtitulo">Manobra passo a passo — seção {modeloAtual.secao}. <b>Passo {Math.min(passo + 1, passosAtuais.length)} de {passosAtuais.length}:</b> {detalheAtual?.prompt || "qual é o próximo passo?"}</p>
              <Svg html={svgChavePasso(modelo, passo, passosAtuais.length)} />
              <div className="lista-cards opcoes-cards">
                {opcoesPasso.map(o => <button key={o} type="button" className={`card-jogo ${erradas.includes(o) ? "errada" : ""}`} onClick={() => escolherPasso(o)}><strong>{o}</strong></button>)}
                {passo >= passosAtuais.length && <button type="button" className="card-jogo acao" onClick={() => iniciarChaves()}>Jogar de novo</button>}
              </div>
            </>}
            {telaJogo === "trafo" && <>
              <h2 className="jogo-titulo">Troca de transformador</h2>
              <p className="jogo-subtitulo">Sequência segura (manual 92483, seção 7.19). <b>Passo {Math.min(passo + 1, PASSOS_TRAFO.length)} de {PASSOS_TRAFO.length}:</b> {detalheAtual?.prompt || "qual é o próximo passo?"}</p>
              <Svg html={svgTrafo(passo)} />
              <div className="lista-cards opcoes-cards">
                {opcoesPasso.map(o => <button key={o} type="button" className={`card-jogo ${erradas.includes(o) ? "errada" : ""}`} onClick={() => escolherPasso(o)}><strong>{o}</strong></button>)}
                {passo >= PASSOS_TRAFO.length && <button type="button" className="card-jogo acao" onClick={iniciarTrafo}>Jogar de novo</button>}
              </div>
            </>}
            {telaJogo === "estruturas" && <>
              <h2 className="jogo-titulo">Reconhecer estruturas</h2>
              <p className="jogo-subtitulo">Estruturas básicas 15/25 kV — manual 92473, seção 6.5</p>
              <div className="lista-cards">
                <button type="button" className={`card-jogo ${subEstruturas === "quiz" ? "selecionado" : ""}`} onClick={() => { setSubEstruturas("quiz"); novoQuiz(); }}>
                  <span className="card-secao">QUIZ</span><strong>🎯 Quiz — 10 desenhos</strong>
                  <span className="card-desc">Rodada de 10 estruturas sorteadas, vale até 1000 pontos.</span>
                </button>
                <button type="button" className={`card-jogo ${subEstruturas === "galeria" ? "selecionado" : ""}`} onClick={() => { setSubEstruturas("galeria"); setFeedback({ html: "Estude a galeria e depois volte ao quiz!", ok: true }); }}>
                  <span className="card-secao">GALERIA</span><strong>🖼️ Galeria N/M/B/T/U</strong>
                  <span className="card-desc">Todas as estruturas em vista frontal, com cotas.</span>
                </button>
              </div>
              {subEstruturas === "galeria" && <>
                {["N","M","B","T","U","TE"].map(fam => (
                  <div key={fam}>
                    <div className="familia-cabecalho"><span className="familia-letra">{fam}</span> — {(FAMILIAS as any)[fam]}</div>
                    <div className="galeria-estruturas">
                      {ESTRUTURAS.filter(([f]: any) => f === fam).map(([f, t]: any) => (
                        <figure key={f + t} className="estrutura-card">
                          <Svg html={svgEstrutura(f, t, true)} />
                          <figcaption>
                            <span className="estrutura-codigo">{f}{t}</span>
                            {LEGADAS.has(f + t) && <span className="legada"> legada</span>}
                            <span className="estrutura-desc">{(TIPOS as any)[t]}</span>
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                  </div>
                ))}
              </>}
              {subEstruturas === "quiz" && quiz && <>
                <h3>Que estrutura é esta?</h3>
                {rodada && <p><b>Desenho {Math.min(rodada.indice + 1, 10)} de 10</b> · Rodada: <b>{rodada.pontos} de 1000 pontos</b></p>}
                <p>Observe cruzeta, posição do poste, isoladores e condutores (frontal + vista de cima).</p>
                <Svg html={svgEstrutura(quiz.fam, quiz.tipo, false)} />
                <div className="lista-cards opcoes-cards">
                  {rodada?.fim
                    ? <button type="button" className="card-jogo acao" onClick={novoQuiz}>🎯 Nova rodada (10 desenhos)</button>
                    : quiz.opcoes.map((o: string) => <button key={o} type="button" className={`card-jogo ${erradas.includes(o) ? "errada" : ""}`} onClick={() => responderEstrutura(o)}><strong>{o}</strong></button>)}
                </div>
              </>}
            </>}
            </div>
          </>}

          <div id="feedback" aria-live="polite">
            {feedback && telaJogo !== "modos" && telaJogo !== "modelos" && telaJogo !== "config" && <div className={`feedback-card ${feedback.ok ? "ok" : "erro"}`} dangerouslySetInnerHTML={{ __html: feedback.html }} />}
          </div>
          {telaJogo === "modos" && <>
            <button id="btn-reiniciar-jogo" type="button" onClick={() => {
              setPontos(0); setSequencia(0); setHistoricoJogo([]);
              localStorage.setItem("cpfl-pontos", "0"); localStorage.setItem("cpfl-sequencia", "0"); localStorage.setItem("cpfl-historico-jogo", "[]");
              setFeedback({ html: "Placar zerado. Bom treino! ⚡", ok: true });
            }}>↺ Reiniciar jogo</button>
            <h3 className="subtitulo-secao">Histórico do jogo</h3>
            <div id="historico-jogo">
              {historicoJogo.length > 0 && <ul>{historicoJogo.slice(0, 8).map((h, i) => <li key={i}>{h.ok ? "✅" : "❌"} {h.texto} <small>({h.pts > 0 ? "+" : ""}{h.pts})</small></li>)}</ul>}
            </div>
          </>}
        </section>
      </main>

      <footer className="rodape">
        <p className="rodape-creditos">⚡ Biblioteca CPFL e Jogo de Estruturas — created by Guilherme Ortiz · Turma 2026 · SENAI</p>
        <p className="rodape-aviso">⚠️ Material de estudo e treinamento. Não substitui os manuais oficiais vigentes nem as normas de segurança (NR-10). Em campo, siga sempre o procedimento oficial, use os EPIs e EPCs e só execute manobras com autorização.</p>
      </footer>
    </>
  );
}
