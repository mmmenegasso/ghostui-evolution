# Git e GitHub — Ghost UI

## 1. O que instalar

- **Git para Windows**  
  Baixe em: https://git-scm.com/download/win  
  Instale com as opções padrão (inclui “Git Bash” e uso do Git no PATH).

- **Conta no GitHub**  
  Se ainda não tiver: https://github.com/signup

---

## 2. Configurar o Git (uma vez no PC)

Abra o **Git Bash** ou o **PowerShell** e rode:

```bash
git config --global user.name "Seu Nome"
git config --global user.email "seu-email@exemplo.com"
```

Use o mesmo e-mail da conta do GitHub.

---

## 3. Limpar o repositório no GitHub e deixar só este projeto

Você quer **apagar tudo que está no repositório remoto** e deixar **só o Ghost UI**. Duas formas:

### Opção A — Repositório já existe no GitHub (limpar e colocar só o Ghost UI)

1. No GitHub: vá no repositório → **Settings** → no final da página, **Delete this repository** (se quiser apagar o repo inteiro e criar um novo com o mesmo nome), **ou** siga a Opção B para “zerar” sem deletar.

2. **Na pasta do projeto** (por exemplo `C:\Users\mmene\Documents\ghost-ui`):

```bash
cd C:\Users\mmene\Documents\ghost-ui
git init
git add .
git commit -m "Ghost UI - versão inicial"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/SEU-REPO.git
git push -u origin main --force
```

- Troque `SEU-USUARIO` e `SEU-REPO` pelo seu usuário e nome do repositório.  
- O `--force` **sobrescreve** o histórico do remoto: o que estiver no GitHub será substituído por este único commit com o Ghost UI.

### Opção B — Criar um repositório novo (vazio) no GitHub

1. No GitHub: **New repository** → nome (ex.: `ghost-ui`) → **Create repository** (não marque README, .gitignore ou license).

2. Na pasta do projeto:

```bash
cd C:\Users\mmene\Documents\ghost-ui
git init
git add .
git commit -m "Ghost UI - versão inicial"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/ghost-ui.git
git push -u origin main
```

- Troque `SEU-USUARIO` pelo seu usuário (e `ghost-ui` pelo nome do repo se for outro).

---

## 4. Resumo rápido

| O que fazer              | Comando / ação |
|--------------------------|----------------|
| Instalar Git             | https://git-scm.com/download/win |
| Configurar nome/email    | `git config --global user.name "..."` e `user.email "..."` |
| Iniciar repositório      | `git init` dentro da pasta do projeto |
| Incluir arquivos         | `git add .` |
| Primeiro commit          | `git commit -m "Ghost UI - versão inicial"` |
| Conectar ao GitHub       | `git remote add origin https://github.com/SEU-USUARIO/REPO.git` |
| Enviar (subir)           | `git push -u origin main` (ou `--force` se estiver limpando repo antigo) |

O `.gitignore` na raiz já evita subir `node_modules/` e `system-core/uploads/`.

Depois disso, o único conteúdo do repositório no GitHub será este projeto (Ghost UI).
