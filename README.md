# Biblioteca CPFL e Jogo de Estruturas ⚡

**SENAI — Created by Guilherme Ortiz · TURMA 2026**

Página em **HTML5 + CSS + JavaScript puro** (sem instalar nada): biblioteca pesquisável dos manuais CPFL com caixa de perguntas e jogo de treinamento (abertura de chaves, troca de transformador e reconhecimento de estruturas N/M/B/T/U com desenhos SVG).

## Como abrir
Abra o `index.html` no navegador, ou publique no GitHub Pages (abaixo).

## Estrutura
```
index.html          página (introdução SENAI + biblioteca + jogo)
css/style.css       visual
js/app.js           busca, perguntas e jogo
dados/manuais.js    ⭐ os manuais e perguntas — edite aqui
```

## Como adicionar um manual novo
Em `dados/manuais.js`, copie um bloco da lista `MANUAIS` e troque:
- `id`: número do arquivo (cad_id_arquivo) — a URL é montada sozinha
- `titulo`, `resumo`
- `capitulos`: pares `["seção", "descrição"]`

Para a caixa de perguntas responder sobre ele, adicione itens em `PERGUNTAS` com palavras-chave em `q`, a resposta em `a` e a fonte em `s`.

## Publicar no GitHub Pages
1. No repositório: **Settings → Pages**
2. Em *Build and deployment*: Source = **Deploy from a branch**, Branch = **main**, pasta **/ (root)**
3. Salve; em ~1 minuto o site fica em `https://droidmarx.github.io/biblioteca-cpfl-jogo-estruturas/`

> Material de estudo. Em campo, siga sempre o manual oficial vigente e as regras de segurança (NR-10, APR).
