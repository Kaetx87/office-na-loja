# Office na loja: como publicar e instalar

Esta pasta é o app completo. Para virar um app instalável, ele precisa estar num site com https.
O GitHub Pages faz isso de graça e o link não expira.

## O que tem na pasta

| Arquivo | Para que serve |
|---|---|
| `index.html` | O app inteiro (aulas, perguntas, plano, anotações, backup) |
| `manifest.webmanifest` | Nome, cores e ícone do app instalado |
| `sw.js` | Faz o app abrir sem internet |
| `icons/` | Ícones do app |
| `LEIA-ME.md` | Este guia (não precisa ir para o site) |

## 1. Publicar no GitHub Pages (uma vez só, uns 10 minutos)

1. Crie uma conta grátis em https://github.com
2. Lá em cima, clique no **+** e depois em **New repository**.
3. Em *Repository name* escreva `office-na-loja`. Deixe marcado **Public** e clique em **Create repository**.
4. Na página que abrir, clique no link **uploading an existing file**.
5. Arraste para a página: `index.html`, `manifest.webmanifest`, `sw.js` e a pasta `icons` inteira.
6. Desça e clique em **Commit changes**.
7. Vá em **Settings** (engrenagem do repositório) e depois em **Pages**, no menu da esquerda.
8. Em *Branch*, escolha **main**, deixe **/(root)** e clique em **Save**.
9. Espere 1 ou 2 minutos e recarregue a página. Vai aparecer o link do app, algo como
   `https://SEU-USUARIO.github.io/office-na-loja/`

Repositório público quer dizer que qualquer um pode ver o código do app. Os dados de quem usa
(progresso e anotações) **não** vão para lá: ficam só no celular de cada pessoa.

## 2. Instalar no celular

**Android (Chrome):** abra o link e toque no botão amarelo **Instalar app** no topo.
Se ele não aparecer, toque no menu **⋮** e depois em **Instalar app** (ou **Adicionar à tela inicial**).

**iPhone (Safari):** abra o link, toque em **Compartilhar** e depois em **Adicionar à Tela de Início**.

Depois de aberto uma vez com internet, o app funciona sem internet.
Para conferir: ligue o modo avião e abra o app pelo ícone.

## 3. Backup

Tudo fica salvo no aparelho. Se a pessoa desinstalar o app, limpar os dados do navegador ou
trocar de celular, perde o que não tiver backup.

Na aba **Minhas anotações**, lá embaixo:
- **Salvar backup** grava um arquivo `.json` na pasta Downloads.
- **Enviar backup** (aparece no celular) manda o arquivo para o WhatsApp, Drive ou e-mail.
- **Restaurar backup** lê o arquivo de volta. Ele junta com o que já existe e não apaga nada.

## 4. Atualizar o app depois (por exemplo, quando entrarem as videoaulas)

1. No repositório do GitHub, clique em **Add file** e depois em **Upload files**, e envie os arquivos novos por cima.
2. No `sw.js`, troque `office-na-loja-v1` por `office-na-loja-v2` (depois v3, v4...).
   Sem isso, os celulares podem continuar mostrando a versão antiga.
3. Quem já instalou recebe a versão nova sozinho: na primeira vez que abrir, ela é baixada por trás
   e aparece a partir da abertura seguinte.

O progresso e as anotações de quem já usa não se perdem com a atualização.
