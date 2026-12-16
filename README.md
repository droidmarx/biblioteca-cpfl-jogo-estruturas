# Biblioteca CPFL e Jogo de Estruturas ⚡

**SENAI — created by Guilherme Ortiz · TURMA 2026**

Página pública em **HTML5 + CSS + JavaScript puro**, no mesmo padrão visual e funcional da página Muse: introdução SENAI com tema elétrico e **cenas temáticas aleatórias** a cada abertura (fechamento de chave acendendo a cidade, abertura desligando, corte de ramal, estouro de fusível, religação, troca de transformador, manobra de faca e inspeção), biblioteca pesquisável dos manuais CPFL, caixa de perguntas com fontes citadas e jogo completo de treinamento.

- **Site público:** https://biblioteca-cpfl-jogo-estruturas.vercel.app (publica sozinho a cada push na `main`)
- **Repositório:** https://github.com/droidmarx/biblioteca-cpfl-jogo-estruturas

## O que tem
- 📚 **Biblioteca:** 5 manuais, capítulos indexados, busca e filtro por manual, link para o PDF original.
- ❓ **Perguntar:** respostas locais citando manual e seção, perguntas sugeridas e histórico no aparelho.
- 🎮 **Jogo:** chaves de todos os modelos (faca, fusível/lâmina, by-pass e GLV clicáveis na ordem das distâncias iguais/diferentes, abrir e fechar; religadora, Omni Rupter, tripolar a óleo e banco de capacitor passo a passo), troca de transformador passo a passo e reconhecimento de estruturas N/M/B/T/U/TE com galeria e quiz (vista frontal + vista de cima, cotas). Pontuação, sequência e histórico salvos no aparelho.

## Estrutura
```
index.html          página (intro SENAI + biblioteca + perguntas + jogo)
css/style.css       visual (tema elétrico azul-noite/âmbar, mobile-first)
js/app.js           intros aleatórias, busca, perguntas e jogo (desenhos SVG)
dados/manuais.js    ⭐ manuais e perguntas — edite aqui para expandir
```

## Como adicionar um manual novo
Em `dados/manuais.js`, copie um bloco da lista `MANUAIS` e troque `id` (cad_id_arquivo — a URL é montada sozinha), `titulo`, `resumo`, `icone`, `cor` e `capitulos` (pares `["seção", "descrição"]`). Para a caixa de perguntas responder sobre ele, adicione itens em `PERGUNTAS` com `titulo`, palavras-chave em `q`, resposta em `a` e fonte em `s`. Depois é só subir no GitHub: a Vercel publica automaticamente.

> Material de estudo e treinamento. Não substitui os manuais oficiais vigentes nem as normas de segurança (NR-10, APR). Em campo, siga sempre o procedimento oficial.
