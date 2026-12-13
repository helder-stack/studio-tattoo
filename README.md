# Landing page — Tatuadora

Landing page estática e responsiva para tatuadora ou estúdio de tatuagem. É feita só com HTML, CSS e JavaScript puro: não tem dependências nem build, e roda direto no GitHub Pages.

## O que tem na página

- Hero com animação de desenho em traço fino e título que aparece linha por linha
- Faixa animada com os estilos de tatuagem
- Portfólio em carrossel: avança sozinho com barra de progresso, aceita deslizar no celular e pausa quando o mouse está em cima
- Galeria "Ver todos os trabalhos" com filtros por estilo
- Visualização ampliada de cada trabalho (setas, deslizar, teclas ← → e Esc) com botão "Quero algo nesse estilo"
- Seções Sobre, Diferenciais, Como funciona, Perguntas frequentes e Localização
- Botões de WhatsApp com mensagem pronta pedindo orçamento e horários
- Botão do Instagram que copia a mensagem e abre o Direct (o Instagram não aceita mensagem pronta)
- Botão flutuante do WhatsApp
- Animações que respeitam a configuração "reduzir movimento" do sistema

## Estrutura

```
├── index.html          Página e textos
├── css/style.css       Visual (cores e fontes nas variáveis do início)
├── js/config.js        Contatos, mensagens e lista do portfólio  ← edite aqui
├── js/main.js          Funcionamento (carrossel, galeria, links)
└── assets/
    ├── favicon.svg
    ├── img/            Foto da tatuadora
    └── portfolio/      Fotos dos trabalhos
```

## Personalizar

### 1. Contatos e mensagens: `js/config.js`

```js
whatsapp: '5511987654321',   // DDI + DDD + número, só dígitos
instagram: 'usuario',        // sem o @
rua: 'Rua Exemplo, 123',
bairroCidade: 'Vila Madalena, São Paulo - SP',
```

As mensagens do WhatsApp ficam em `mensagens`. Em `trabalho`, o trecho `{titulo}` é trocado pelo nome do trabalho que a pessoa estava vendo.

### 2. Fotos do portfólio

1. Coloque as fotos em `assets/portfolio/`. O ideal é proporção 4:5 (ex.: 1080×1350), em `.jpg` ou `.webp`, com menos de 300 KB cada.
2. Em `js/config.js`, troque `desenho: 'a1'` por `imagem: 'assets/portfolio/nome-da-foto.jpg'`:

```js
{ titulo: 'Peônia', detalhe: 'Floral · Ombro', estilo: 'Floral', imagem: 'assets/portfolio/peonia.jpg' },
```

Os filtros da galeria são criados automaticamente a partir do campo `estilo`. Dá para adicionar ou remover quantos trabalhos quiser.

### 3. Foto da tatuadora

Coloque a foto em `assets/img/` e, no `index.html`, troque a linha:

```html
<div class="photo">Foto da tatuadora</div>
```

por:

```html
<img src="assets/img/tatuadora.jpg" alt="Nome da tatuadora no estúdio">
```

### 4. Textos

Todos os textos estão no `index.html`. Procure por `[` para achar o que precisa ser preenchido: endereço, horário de funcionamento e política do sinal. Troque também o nome "Marina Vale", que é um exemplo, no título da página, no logo, na seção Sobre e no rodapé.

### 5. Cores

No início do `css/style.css`:

```css
--accent: #D08B6E;       /* cor de destaque */
--accent-dark: #8A4630;  /* destaque sobre o fundo claro */
```

## Rodar no computador

Basta abrir o `index.html` no navegador. Se preferir um servidor local:

```bash
npx serve .
# ou
python3 -m http.server 8000
```

## Publicar no GitHub Pages

1. Crie um repositório no GitHub (ex.: `tatuadora-landing-page`).
2. Envie os arquivos:
   ```bash
   git init
   git add .
   git commit -m "Landing page da tatuadora"
   git branch -M main
   git remote add origin https://github.com/SEU-USUARIO/tatuadora-landing-page.git
   git push -u origin main
   ```
   Se preferir sem terminal: no repositório, clique em **Add file › Upload files** e arraste o conteúdo da pasta.
3. No repositório, vá em **Settings › Pages**.
4. Em **Build and deployment › Source**, escolha **Deploy from a branch**, selecione a branch `main` e a pasta `/ (root)` e clique em **Save**.
5. Em alguns minutos o site estará em `https://SEU-USUARIO.github.io/tatuadora-landing-page/`.

**Domínio próprio:** em **Settings › Pages › Custom domain**, informe o domínio (ex.: `marinavale.com.br`) e crie no provedor do domínio um registro `CNAME` apontando para `SEU-USUARIO.github.io`.

## Créditos

- Fontes: Cormorant Garamond, Manrope e Pinyon Script, do Google Fonts (licença SIL Open Font License)
- Ilustrações do portfólio: desenhos de exemplo feitos para este projeto, para serem substituídos pelas fotos reais
- Desenvolvimento: Hélder De Lima
