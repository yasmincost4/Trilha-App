# Trilhaativa — app instalável (PWA)

Estes arquivos formam um **app instalável**: abre da tela inicial do celular com ícone próprio, tela cheia (sem barra do navegador) e funciona offline.

## Os arquivos (mantenha todos juntos, na mesma pasta)

- `index.html` — o app
- `manifest.json` — identidade do app (nome, cores, ícones)
- `sw.js` — service worker (faz abrir offline)
- `icon-192.png`, `icon-512.png` — ícones
- `icon-maskable-512.png` — ícone adaptável (Android)
- `apple-touch-icon.png` — ícone do iPhone/iPad

## O detalhe mais importante

Um PWA **só instala quando está hospedado num endereço `https://`**. Abrir o `index.html` com dois cliques no computador (`file://`) mostra o app, mas **não** deixa instalar nem funciona offline. Precisa colocar online primeiro.

## Como colocar online (grátis, sem servidor próprio)

Qualquer uma destas serve. A mais simples pra começar:

**Netlify Drop** (não precisa criar conta pra testar)
1. Abra `https://app.netlify.com/drop`
2. Arraste a **pasta inteira** (com todos os arquivos acima) pra janela.
3. Ele te dá um endereço `https://...netlify.app`. Pronto, está no ar.

**GitHub Pages** (se você já usa GitHub)
1. Crie um repositório e suba todos os arquivos.
2. Settings → Pages → Branch: `main` → Save.
3. Em ~1 min o app fica em `https://seu-usuario.github.io/nome-do-repo/`.

## Como instalar no celular (depois de estar online)

**Android (Chrome):** abra o endereço → aparece o botão verde **"Instalar app"** no canto, ou o próprio Chrome sugere "Adicionar à tela inicial".

**iPhone/iPad (Safari):** abra o endereço no **Safari** → toque em **Compartilhar** (quadrado com seta) → **Adicionar à Tela de Início** → **Adicionar**. (O botão verde no app mostra esse passo a passo.)

## Observações

- Os dados (saldo e reservas) ficam salvos **no aparelho de quem usa**, via `localStorage`. Cada pessoa tem o seu, e some se limpar os dados do navegador. Pra reservas compartilhadas entre pessoas/professores, o próximo passo seria um back-end.
- As fontes vêm do Google Fonts na primeira vez; depois o service worker as guarda e o visual continua igual offline.

## Trocar as ilustrações por fotos reais (opcional)

O app já vem com cenas ilustradas (cachoeira, Pedra Selada, rio, araucárias). Elas funcionam offline e não têm problema de direitos de imagem. Se você quiser usar **fotos reais**, o encaixe já está pronto — a ilustração fica como reserva caso a foto não carregue.

**Foto no topo (hero):** coloque um arquivo chamado `hero.jpg` na mesma pasta do `index.html`. Pronto — ele aparece atrás do título automaticamente.

**Foto em um card:** no `index.html`, ache a lista `ATIVIDADES` (começo do `<script>`). Em cada atividade, adicione o campo `foto`, por exemplo:

```
{ id:1, cat:'yoga', ... , foto:'fotos/yoga-amanhecer.jpg' },
```

Crie uma pasta `fotos/` ao lado do `index.html` e ponha as imagens lá. Se o arquivo não existir ou não carregar, a ilustração continua aparecendo — nada quebra.

**Onde achar fotos livres de Visconde de Mauá:** sites como Unsplash e Pexels têm imagens de uso livre. Busque por "Visconde de Mauá", "Pedra Selada", "Serra da Mantiqueira", "cachoeira". Prefira fotos suas ou com licença livre — evite pegar de sites de pousadas/agências, que têm direitos de autor. Formato ideal: paisagem, cerca de 600×400px, salvas como `.jpg` leve.

