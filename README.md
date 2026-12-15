# Aroma de Café — Landing page

Site estático em HTML, CSS e JavaScript, pronto para GitHub Pages/Cloudflare Pages.

## Antes de publicar

1. Abra `js/catalogo.js`.
2. Preencha `whatsapp` com o número oficial em formato internacional, apenas números (ex.: `5581999999999`).
3. Cadastre produtos reais no array `products`, incluindo nome, descrição, composição, preço e caminho da imagem.
4. Adicione as fotografias em `assets/images/produtos/`.
5. Substitua a imagem em `assets/logo/logo-aroma-original.webp` por uma versão de melhor resolução quando estiver disponível. O arquivo atual é a imagem original enviada, sem alteração.

## Testar localmente

Abra `index.html` no navegador. Para um teste mais próximo da hospedagem, use uma extensão de servidor local ou rode `python -m http.server` na pasta do projeto.

## Publicar no Cloudflare Pages

- Crie um repositório no GitHub e envie todos os arquivos desta pasta.
- No Cloudflare, abra Workers & Pages → Create → Pages → Connect to Git.
- Selecione o repositório.
- Framework preset: None.
- Build command: deixe vazio.
- Build output directory: `/` (raiz).
- Salve e publique.

## Observações

- O catálogo inicial não contém produtos individuais nem preços porque esses dados ainda não foram fornecidos.
- Os cards de linhas são institucionais. Ao clicar, abrem o pop-up da categoria; para pedidos reais, cadastre os produtos e seus detalhes confirmados.
- O número de WhatsApp está intencionalmente vazio. O botão informa que falta configurá-lo até que o número oficial seja inserido.
- Não há botão flutuante de WhatsApp.
- O endereço, horário e eventual taxa de entrega são tratados na conversa, conforme definido no briefing.
