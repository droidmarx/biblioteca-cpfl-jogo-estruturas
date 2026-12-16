# Biblioteca CPFL e Jogo de Estruturas ⚡

**SENAI — created by Guilherme Ortiz · TURMA 2026**

Página pública em **Next.js (App Router) + React + TypeScript**, espelhando a página Muse original: introdução SENAI com tema elétrico e **cenas temáticas aleatórias** a cada abertura (fechamento de chave acendendo a cidade, abertura desligando, corte de ramal, estouro de fusível, religação, troca de transformador, manobra de faca e inspeção), biblioteca pesquisável dos manuais CPFL, caixa de perguntas com fontes citadas e jogo completo de treinamento.

- **Site público:** https://biblioteca-cpfl-jogo-estruturas.vercel.app
- **Repositório:** https://github.com/droidmarx/biblioteca-cpfl-jogo-estruturas

## O que tem

- 📚 **Biblioteca:** 5 manuais, capítulos indexados, busca e filtro por manual, link para o PDF original.
- ❓ **Perguntar:** respostas locais citando manual e seção, perguntas sugeridas e histórico salvo no aparelho.
- 🎮 **Jogo:** chaves de todos os modelos (faca, fusível/lâmina, by-pass e GLV clicáveis na ordem das distâncias iguais/diferentes, abrir e fechar; religadora, Omni Rupter, tripolar a óleo e banco de capacitor passo a passo), troca de transformador passo a passo e reconhecimento de estruturas N/M/B/T/U/TE com galeria e quiz (vista frontal + vista de cima, cotas). Pontuação, sequência e histórico salvos no aparelho.

## Como rodar localmente

Pré-requisito: [Node.js](https://nodejs.org) 20 LTS (ou superior) instalado.

```bash
npm install     # instala as dependências (só na primeira vez)
npm run dev     # ambiente de desenvolvimento em http://localhost:3000
```

Para testar a versão de produção localmente:

```bash
npm run build   # gera a build de produção
npm start       # serve a build em http://localhost:3000
```

## Estrutura do projeto

```
app/
  layout.tsx      layout raiz (importa o CSS global, título e metadados)
  page.tsx        página principal (intro + abas Biblioteca/Perguntar/Jogo)
  globals.css     visual completo (tema elétrico azul-noite/âmbar, mobile-first)
components/       componentes React (intro SENAI, biblioteca, perguntas, jogo)
lib/              desenhos SVG das cenas/estruturas e lógica de busca e do jogo
dados/
  manuais.ts      ⭐ manuais e perguntas — edite aqui para expandir
```

## Como adicionar um manual novo

Tudo fica em **`dados/manuais.ts`** — não precisa mexer em nenhum componente: a página monta o card, o filtro e a busca sozinha.

1. Na lista `MANUAIS`, copie um bloco inteiro (de `{` até `},`), cole antes do `]` final e troque:
   - `id` — número do arquivo no HighTech School (`cad_id_arquivo`); a URL do PDF original é montada automaticamente a partir dele;
   - `titulo` — nome do manual;
   - `icone` — um emoji para o card;
   - `cor` — cor de destaque em hexadecimal, ex.: `"#1a7f4b"`;
   - `resumo` — 2 a 3 frases sobre o conteúdo;
   - `capitulos` — lista de pares `["seção", "descrição curta"]`, ex.: `["7.1", "Chave faca unipolar"]`.
2. Para a caixa de perguntas responder sobre o manual novo, adicione itens na lista `PERGUNTAS` do mesmo arquivo:
   - `titulo` — a pergunta legível, mostrada nas sugestões;
   - `q` — palavras-chave **sem acento** (é o que a busca compara);
   - `a` — a resposta, citando a seção do manual;
   - `s` — fonte no formato `"88862 · 7.1.1"` (id do manual · seção).
3. Confira com `npm run dev` e depois suba para o GitHub (commit + push na `main`): a Vercel publica automaticamente.

> Como é TypeScript, mantenha as vírgulas e as aspas dos blocos copiados — se algo ficar fora do formato, o `npm run build` aponta a linha do erro.

## Deploy (Vercel)

O deploy é **automático pelo GitHub**: todo push na branch `main` dispara uma nova publicação na Vercel, e o site público em https://biblioteca-cpfl-jogo-estruturas.vercel.app é atualizado em poucos minutos, sem nenhum passo manual. Pushes em outras branches geram URLs de pré-visualização (preview) para testar antes de ir para a `main`.

> ⚠️ Material de estudo e treinamento. Não substitui os manuais oficiais vigentes nem as normas de segurança (NR-10, APR). Em campo, siga sempre o procedimento oficial, use os EPIs e EPCs e só execute manobras com autorização.
