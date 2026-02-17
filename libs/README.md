# Bibliotecas externas (libs)

Esta pasta fica **na raiz do Node** (`system-core/libs/`). O sistema referencia os arquivos via `/libs/...`, assim você pode atualizar o sistema (pasta `public/`) sem precisar reenviar as bibliotecas, e atualizar as libs só quando quiser.

O Express está configurado para servir esta pasta em **`/libs`** (ver `server.js`).

---

**Quando precisar de novas bibliotecas:** use o mesmo procedimento — (1) se tiver no npm, instale com `npm install ...` e exponha em `/libs/...` no `server.js`; (2) se for CSS/fontes/outro asset, baixe e coloque em `libs/nome-da-lib/`, depois referencie no sistema como `/libs/nome-da-lib/...`. Documente aqui no README e avise na equipe para manter o padrão (tudo local, sem CDN).

---

## 1. Chart.js

**Uso:** Gráficos em dashboard2 e dashboard3.

**Instalação:** via npm (já configurado). O servidor Express serve o build do `node_modules` em `/libs/chart.js/`.

```bash
npm install chart.js --save
```

O `server.js` já expõe `node_modules/chart.js/dist` em **`/libs/chart.js/`**, então não é preciso copiar nada para a pasta `libs/`.

**URL no sistema:** `/libs/chart.js/chart.umd.min.js`

**Atualizar versão:** `npm update chart.js` (a versão fica fixada no `package.json`).

---

## 2. Font Awesome

**Uso:** Ícones em todas as páginas (index, dashboard2, dashboard3, forms, tipografia).

**Onde baixar:**
- Site: https://fontawesome.com/
- Free for Web: https://fontawesome.com/download (é preciso conta gratuita)
- Ou via CDN (para baixar os arquivos): descompacte o que vier no pacote “Web” (CSS + pasta `webfonts/`)

**Arquivos necessários:**
- `css/all.min.css` (ou `all.css`)
- Pasta `webfonts/` com os `.woff2` (e eventualmente `.woff`) referenciados no CSS

**Estrutura nesta pasta:**
```
libs/
  fontawesome/
    css/
      all.min.css
    webfonts/
      fa-solid-900.woff2
      fa-regular-400.woff2
      fa-brands-400.woff2
      (outros que o all.min.css referenciar)
```

**URL no sistema:** `/libs/fontawesome/css/all.min.css`

**Versão usada no projeto:** 6.4.0 (recomendo manter essa ou anotar a que você colocar aqui).

---

## 3. Fonte Inter

**Uso:** Fonte principal do sistema (global.css e várias páginas). Pesos usados: 200, 300, 400, 500, 600, 700.

**Onde baixar:**  
https://fonts.google.com/specimen/Inter → botão **“Download family”**.

**Importante:** o pacote da Inter **não vem com CSS**. Só traz os arquivos de fonte (.ttf). Você precisa colocar os arquivos em `libs/inter/` e usar o **inter.css** que já está nesta pasta (ele declara o `@font-face` e aponta para os arquivos).

**Conteúdo do download oficial (resumo do README deles):**
- **Variable font** (um arquivo cobre todos os pesos):
  - `Inter-VariableFont_opsz,wght.ttf`
  - `Inter-Italic-VariableFont_opsz,wght.ttf` (se precisar itálico)
- **Static fonts** (um arquivo por peso), na pasta `static/`:
  - Ex.: `Inter_18pt-Thin.ttf`, `Inter_18pt-ExtraLight.ttf`, `Inter_18pt-Light.ttf`, `Inter_18pt-Regular.ttf`, `Inter_18pt-Medium.ttf`, `Inter_18pt-SemiBold.ttf`, `Inter_18pt-Bold.ttf`, etc.

**Duas opções:**

### Opção A – Variable font (recomendado, um arquivo só)

1. Na pasta do download, pegue **`Inter-VariableFont_opsz,wght.ttf`**.
2. Crie `libs/inter/` e coloque aí:
   - esse `.ttf` (pode renomear para `Inter-Variable.ttf` se quiser)
   - o arquivo **`inter.css`** que está em `libs/inter/inter.css` neste projeto (ele já referencia o variable).

Estrutura:
```
libs/
  inter/
    inter.css
    Inter-VariableFont_opsz,wght.ttf
```

### Opção B – Static (vários arquivos, um por peso)

1. Na pasta do download, dentro de `static/`, pegue os que correspondem aos pesos que o sistema usa (200–700):
   - 200 → `Inter_18pt-ExtraLight.ttf`
   - 300 → `Inter_18pt-Light.ttf`
   - 400 → `Inter_18pt-Regular.ttf`
   - 500 → `Inter_18pt-Medium.ttf`
   - 600 → `Inter_18pt-SemiBold.ttf`
   - 700 → `Inter_18pt-Bold.ttf`
2. Coloque esses `.ttf` em `libs/inter/` (pode renomear para `Inter-200.ttf`, `Inter-300.ttf`, etc.).
3. Use o **`inter-static.css`** (exemplo em `libs/inter/inter-static.css`) que declara um `@font-face` por peso e aponta para cada arquivo.

**URL no sistema:** `/libs/inter/inter.css` (variable) ou `/libs/inter/inter-static.css` (static).

Os arquivos `inter.css` e `inter-static.css` **já estão nesta pasta** no projeto; a Inter não fornece CSS, só os .ttf. Você só precisa baixar a família, copiar o(s) .ttf para `libs/inter/` e manter esses nomes de arquivo (ou ajustar o `url()` dentro do CSS se renomear).

---

## Resumo – onde pegar cada uma

| Biblioteca   | Como obter |
|-------------|------------|
| **Chart.js** | `npm install chart.js` (servido em `/libs/chart.js/` pelo Express) |
| **Font Awesome** | https://fontawesome.com/download (Free for Web) → colocar em `libs/fontawesome/` |
| **Inter** | https://fonts.google.com/specimen/Inter → “Download family” (não traz CSS; use o `inter.css` de `libs/inter/`) |

---

## URLs no sistema (quando passar a usar libs em vez de CDN)

- **Chart.js:** `src="/libs/chart.js/chart.umd.min.js"` (já vem do npm, basta apontar o script)
- **Font Awesome:** `href="/libs/fontawesome/css/all.min.css"` (depois de colocar os arquivos em `libs/fontawesome/`)
- **Inter:** `href="/libs/inter/inter.css"` (depois de colocar o(s) .ttf em `libs/inter/` e remover o `@import` do Google no `global.css`)

Assim as bibliotecas ficam separadas do código do sistema e podem ser atualizadas quando você quiser (Chart.js via `npm update chart.js`).
