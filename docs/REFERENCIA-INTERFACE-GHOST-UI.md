# Referência da Interface — Ghost UI

Documentação do layout, comunicação e design system do projeto para manter consistência ao evoluir o sistema.

---

## 1. Arquitetura geral

- **Shell:** `public/index.html` é o único ponto de entrada. Contém sidebar, topbar e um **iframe** que carrega as páginas internas.
- **Páginas internas:** Qualquer HTML em `public/` (ex.: `dashboard3.html`, `products.html`) é carregado **dentro** do iframe. Não têm sidebar/topbar; só o conteúdo da tela.
- **Modais e toasts:** Ficam **sempre no index.html**. Páginas internas não têm modais próprios; pedem ao index via mensagem e o index abre o modal/toast.

```
┌─────────────────────────────────────────────────────────────┐
│ index.html (body)                                           │
│  ├── ambient-light (orbs de fundo)                          │
│  ├── login-overlay (tela de login, z-index 10000)            │
│  └── app-window                                              │
│       ├── sidebar (80px) + orb-sidebar                       │
│       ├── main-wrapper                                       │
│       │    ├── top-bar                                       │
│       │    └── iframe-container → iframe#mainIframe          │
│       │         └── [dashboard3.html ou outra página]        │
│       └── toast-container (fixed bottom-right)               │
│  ┌─────────────────────────────────────────────────────┐     │
│  │ modal-overlay (editModal, photoModal, exportModal)  │     │
│  │ z-index 10000, centralizado                        │     │
│  └─────────────────────────────────────────────────────┘     │
└─────────────────────────────────────────────────────────────┘
```

---

## 2. Localização de toasts e modais

### 2.1 Toasts

- **Arquivo:** `public/index.html`
- **Container:** `#toastContainer`
- **Posição:** `position: fixed; bottom: 30px; right: 30px; z-index: 9999`
- **Estrutura de cada toast:**
  - **Cabeçalho:** ícone (cor do tema) + título (`.toast-title`, 14px, font-weight 600)
  - **Linha divisória:** `.toast-divider` — `height: 1px; background: rgba(255, 255, 255, 0.08)`
  - **Corpo:** `.toast-body` — 13px, `color: rgba(255, 255, 255, 0.7)`, `padding-left: 36px`
- **Estilo:** fundo `var(--bg-glass-strong)`, borda esquerda 3px na cor do tema, `backdrop-filter: blur(12px)`, `border-radius: 8px`
- **API no index:** `createToast(msg, type, title)`
  - `msg`: string ou `{ title: string, message: string }`
  - `type`: `'success' | 'error' | 'warning' | 'info'`
  - Ícones por tipo: success → `fa-circle-check`, error → `fa-circle-xmark`, warning → `fa-triangle-exclamation`, info → `fa-circle-info`
- **Duração:** 4000 ms, depois o toast é removido.

### 2.2 Modais

Todos em `public/index.html`, mesma base de estilo.

| ID            | Classe         | Uso                    |
|---------------|----------------|------------------------|
| `loginOverlay`| `.login-overlay` | Tela de login (antes do app) |
| `editModal`   | `.modal-overlay`| Meus Dados / Perfil do usuário |
| `photoModal`  | `.modal-overlay`| Editar foto (crop)     |
| `exportModal` | `.modal-overlay`| Exportar dados (PDF, Excel, CSV) |

- **Posição:** `position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; z-index: 10000`
- **Overlay:** `background-color: rgba(0, 0, 0, 0.6); backdrop-filter: blur(10px)`
- **Conteúdo:** `.modal-content` — `background: rgba(20, 20, 25, 0.7); backdrop-filter: blur(40px); border-radius: 24px; border: var(--border-highlight)`
- **Abrir/fechar:** adicionar/remover a classe `active` no elemento do modal. Ex.: `openExportModal()` → `exportModal.classList.add('active')`.

---

## 3. Comunicação index ↔ páginas (iframe)

Usar **postMessage** entre `window` (index) e `iframe.contentWindow` (página interna). Origens podem ser diferentes; usar `'*'` ou a origem esperada no `postMessage`.

### 3.1 Mensagens **do index para o iframe**

| type          | payload     | Efeito na página interna |
|---------------|-------------|---------------------------|
| `themeChange` | `{ color: string }` (hex) | Atualizar orbs e textos de destaque (ex.: `--theme-accent`, `--theme-accent-rgb` e cores dos orbs). |

- Enviada quando:
  - O usuário troca a cor no seletor do topbar (`setTheme()`).
  - O iframe termina de carregar (`iframe.onload`), para sincronizar a cor atual.

### 3.2 Mensagens **do iframe para o index**

| type              | payload (opcional) | Efeito no index |
|-------------------|--------------------|-----------------|
| `showToast`       | `message: string` ou `{ title, message, type? }` | Chama `createToast()`. Se tiver `title` e `message`, usa ambos; senão só `message` como título. |
| `openModal`       | —                  | Abre o modal de perfil (`editModal`). |
| `openExportModal` | —                  | Abre o modal de exportação (`exportModal`). |
| `requestTheme`    | —                  | Index responde enviando ao iframe `{ type: 'themeChange', color: string }` com a cor atual (`--primary-color`). |

**Exemplo (dentro da página no iframe):**

```javascript
// Abrir modal de exportação (ex.: ao clicar em "Exportar")
if (window.parent) {
  window.parent.postMessage({ type: 'openExportModal' }, '*');
}

// Mostrar toast com título e corpo
if (window.parent) {
  window.parent.postMessage({
    type: 'showToast',
    title: 'Título',
    message: 'Corpo da mensagem',
    type: 'success'
  }, '*');
}

// Pedir a cor do tema ao carregar a página
if (window.parent) {
  window.parent.postMessage({ type: 'requestTheme' }, '*');
}
```

**No index (listener já existente):**

- `themeChange` → não é tratado no index (é enviado pelo index).
- `requestTheme` → index lê `--primary-color` e envia `themeChange` para o iframe.

---

## 4. Tipografia

- **Fonte global:** `Inter` (Google Fonts), pesos 200, 300, 400, 500, 600.  
  - Index: via `global.css` (e possível link no HTML).  
  - Páginas internas (ex.: dashboard3):  
    `family=Inter:wght@200;300;400;500;600`

### 4.1 Index (topbar, sidebar, modais)

| Uso            | Regra / classe     | Tamanho | Peso  | Outros |
|----------------|--------------------|---------|-------|--------|
| Título da página | `.page-title`     | 18px   | 300   | uppercase, letter-spacing 1px |
| Destaque do título | `.page-title strong` | 18px | 700   | `color: var(--primary-color)` |
| Nome do usuário | `.user-name`      | 13px   | 500   | — |
| Itens de menu  | `.menu-item`       | 13px   | —     | — |
| Toast título   | `.toast-title`    | 14px   | 600   | — |
| Toast corpo    | `.toast-body`     | 13px   | —     | — |
| Modal título   | `.modal-header h2`| 22px   | 600   | — |
| Labels em modais | `.form-group label` | 12px | 500 | color rgba(255,255,255,0.5) |

### 4.2 Páginas internas (ex.: dashboard3.html)

| Uso              | Classe / elemento | Tamanho | Peso  | Outros |
|------------------|-------------------|---------|-------|--------|
| Título da tela   | `.brand h1`       | 24px   | 300   | uppercase, letter-spacing 2px |
| Destaque no título | `.brand span`, `.theme-accent` | 24px | 600 | cor do tema |
| Subtítulo        | `.brand-subtitle` | 11px   | —     | uppercase, letter-spacing 1px, rgba(255,255,255,0.4) |
| Botão ghost      | `.btn-ghost`      | 12px   | —     | uppercase, letter-spacing 1px |
| Filtros          | `.filter-item`   | 13px   | —     | — |
| Card categoria   | `.card-cat`       | 11px   | —     | uppercase, letter-spacing 1px |
| Card título      | `.card-title`     | 16px   | 500   | — |
| Card valor       | `.card-value`     | 32px   | 300   | — |
| Card variação    | `.card-change`   | 12px   | —     | — |
| Título de gráfico/tabela | `.chart-title`, `.table-title` | 16px | 500 | — |
| Subtítulo de gráfico | `.chart-subtitle` | 11px | — | uppercase, letter-spacing 1px |
| Cabeçalho tabela | `th`              | 11px   | 500   | uppercase, letter-spacing 1px |
| Células tabela   | `td`              | 13px   | —     | — |
| Insights título  | `.insights-title` | 16px   | 500   | — |
| Insights corpo   | `.insights-content` | 13px | —   | line-height 1.6 |

---

## 5. Transparências e “vidro” (glass)

Objetivo: manter referência para não “perder” o layout ao alterar estilos.

### 5.1 Variáveis no index (`:root`)

| Variável          | Valor                         | Uso |
|-------------------|-------------------------------|-----|
| `--bg-body`       | `#050505`                     | Fundo do body |
| `--bg-glass`      | `rgba(15, 15, 20, 0.3)`       | Fundo da janela do app (app-window) |
| `--bg-glass-strong` | `rgba(20, 20, 25, 0.75)`    | Toasts, dropdowns, modais (conteúdo) |
| `--border-glass`  | `1px solid rgba(255, 255, 255, 0.08)` | Bordas sutis |
| `--border-highlight` | `1px solid rgba(255, 255, 255, 0.15)` | Bordas em destaque (sidebar ativo, modais) |
| `--primary-color` | hex (ex.: `#8b5cf6`)         | Cor do tema |
| `--theme-rgb`     | `"139, 92, 246"` (ex.)        | Mesma cor em RGB para rgba() |

### 5.2 Uso por componente (index)

| Área           | Background                    | Borda              | Blur / observação |
|----------------|-------------------------------|--------------------|----------------------------------|
| body           | `--bg-body`                   | —                  | — |
| app-window     | `--bg-glass`                  | —                  | `backdrop-filter: blur(50px)` |
| sidebar        | `rgba(0,0,0,0.06)`            | `--border-glass` (direita) | Orb atrás; conteúdo com z-index 1 |
| top-bar        | (herda do main-wrapper)       | —                  | Sem fundo próprio |
| iframe-container | `rgba(0, 0, 0, 0.2)`        | `--border-highlight` (topo e esquerda) | `border-radius` 30px top-left |
| toast          | `--bg-glass-strong`           | `--border-highlight` + borda esquerda 3px tema | `backdrop-filter: blur(12px)` |
| modal overlay  | `rgba(0, 0, 0, 0.6)`          | —                  | `backdrop-filter: blur(10px)` |
| modal content  | `rgba(20, 20, 25, 0.7)`       | `--border-highlight` | `backdrop-filter: blur(40px)` |
| theme-drawer / floating-menu | `--bg-glass-strong` ou rgba(20,20,25,0.95) | `--border-highlight` | `backdrop-filter: blur(20px)` |

### 5.3 Páginas internas (ex.: dashboard3.html)

| Área            | Background                    | Borda              | Blur / observação |
|-----------------|-------------------------------|--------------------|----------------------------------|
| body            | `#030305` + `url('bg.jpg')`   | —                  | `background-attachment: fixed` |
| main-container  | `rgba(10, 10, 10, 0.3)`       | `1px solid rgba(255,255,255,0.1)` | `backdrop-filter: blur(40px)`, `border-radius: 30px` |
| header (da página) | —                         | `1px solid rgba(255,255,255,0.08)` (bottom) | — |
| card            | transparent                   | `1px solid rgba(255,255,255,0.08)` | Hover: `rgba(255,255,255,0.02)` e borda mais clara |
| chart-card / table-wrapper | transparent | `1px solid rgba(255,255,255,0.08)` | — |
| insights-card   | transparent                   | `1px solid rgba(255,255,255,0.08)` | — |
| filter active   | —                             | `2px solid` na cor do tema        | Cor do texto: tema |

---

## 6. Orbs (ambiente / tema)

### 6.1 Index

- **Orbs de fundo (body):**
  - `.orb-primary`: 900×900px, `top: -30%; left: -10%`, opacidade 0.7, `filter: blur(100px)`, animação `float` 20s.
  - `.orb-secondary`: 800×800px, `bottom: -25%; right: -10%`, animação com delay -5s, opacidade 0.5.
  - Cores aplicadas via JS em `updateOrbs(color)` com `radial-gradient(circle, rgba(r,g,b, 0.3 ou 0.1) 0%, transparent 70%)`. Não usar variável CSS dentro de `rgba()` no próprio CSS.

- **Orb na sidebar:**
  - `#orbSidebar`: 280×280px, centralizado na sidebar, `blur(80px)`, opacidade 0.7, mesma animação `float` e mesma cor do tema (`rgba(..., 0.35)` no centro do gradiente).
  - Atualizado em `updateOrbs()` junto com os orbs do body.

### 6.2 Páginas internas (ex.: dashboard3)

- Dois orbs (`.orb-1`, `.orb-2`) nas mesmas posições lógicas do index para continuidade visual:
  - `.orb-1`: 900×900px, `top: -30%; left: -10%`, opacidade 0.85.
  - `.orb-2`: 800×800px, `bottom: -25%; right: -10%`, opacidade 0.7.
- Cores definidas por JS ao receber `themeChange`:  
  `radial-gradient(circle, rgba(r,g,b, 0.45) 0%, transparent 70%)` e `0.25` no segundo.
- Animação: mesma `float` 20s, `blur(100px)`.

---

## 7. Cor do tema nas páginas internas

- O index envia a cor em hex via `themeChange`.
- Na página interna (ex.: dashboard3):
  - **Orbs:** atualizados com o hex recebido (converter para RGB para o gradiente).
  - **Textos em destaque:** variáveis CSS definidas no `documentElement` da página:
    - `--theme-accent`: hex (ex.: `#8b5cf6`).
    - `--theme-accent-rgb`: `"r, g, b"` para uso em `rgba(var(--theme-accent-rgb), 0.4)` em sombras.
  - Classe **`.theme-accent`**: `color: var(--theme-accent, #8b5cf6)`.
  - **`.theme-accent.glow`:** `text-shadow` com `rgba(var(--theme-accent-rgb), 0.4)`.
- Onde usar: título da tela (ex.: “Gerencial”), filtro ativo, alguns labels de card, títulos de gráfico/tabela, “Insights”, ícone do bloco de insights.

---

## 8. Resumo rápido para novas telas

1. **Só conteúdo:** nova página é só o que vai dentro do iframe (sem sidebar/topbar).
2. **Orbs:** usar as mesmas posições e animação do dashboard3 e atualizar cores no listener de `themeChange`.
3. **Texto em destaque:** definir `--theme-accent` e `--theme-accent-rgb` no `themeChange` e usar `.theme-accent` onde fizer sentido.
4. **Modais/toasts:** não criar na página; enviar `openModal`, `openExportModal` ou `showToast` para o index.
5. **Tipografia e transparências:** seguir esta referência (Inter, tamanhos e pesos acima; mesmos valores de rgba e bordas) para manter o layout e a sensação “Ghost UI”.

---

*Documento de referência do projeto Ghost UI. Atualizar este arquivo quando mudar estrutura de modais, toasts, comunicação ou design system.*
