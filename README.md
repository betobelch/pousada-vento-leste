<div align="center">

# Pousada Vento Leste

**Site demonstrativo de uma pousada fictícia em Itacaré (BA), com pedido de reserva e SEO técnico para hotelaria.**

![Node.js](https://img.shields.io/badge/Node.js-22+-0f4f5c) ![JavaScript](https://img.shields.io/badge/JavaScript-sem_framework-6b7058) ![Licença](https://img.shields.io/badge/licen%C3%A7a-MIT-b4532a)

Português · [English](README.en.md) · [Ver o site](https://pousada-vento-leste.bittracos.workers.dev)

![Página inicial: título “Pousada em Itacaré, a 300 m da Praia da Ribeira”, consulta de datas e ilustração da praia ao pôr do sol](docs/inicio.webp)

</div>

A pousada, as pessoas, os preços, os telefones (`90000-0000`), os e-mails (`.example`) e o endereço são inventados. Os artigos citam lugares reais de Itacaré, mas são conteúdo ilustrativo. Os formulários não enviam nada: os dados ficam só no navegador de quem testa.

## O problema

Quem procura uma pousada quer ver a suíte, o preço e se há vaga, e os buscadores precisam ler as mesmas informações sem adivinhar. Quando preço, capacidade e endereço aparecem só no texto, ou diferentes em cada página, o site perde espaço para as agências de reserva.

## A solução

- **Reserva com estimativa:** datas validadas, capacidade da suíte respeitada e valor calculado na hora.
- **Dados estruturados em todas as páginas:** `Organization` + `BedAndBreakfast` no site inteiro, `HotelRoom` + `Offer` nas suítes, `TouristTrip` nos passeios e `BlogPosting` nos artigos.
- **FAQ em quatro páginas:** o texto visível e o `FAQPage` saem do mesmo dado, então não divergem.
- **Medição com consentimento (LGPD):** GA4 e Pixel da Meta só depois do “Aceitar”, com a origem da visita (UTM) gravada no pedido.
- **Painel “Bastidores do SEO”:** mostra, dentro do site, os blocos JSON-LD da página, os eventos de medição e um gerador de links com UTM. É recurso só da demonstração.
- **Ilustrações próprias em SVG:** uma cena para o topo, uma para cada suíte e uma para cada artigo (`src/imagens/cenas.mjs`).

| ![Suíte Mar com diária e comodidades](docs/suites.webp) | ![Pedido de reserva com estimativa](docs/reserva.webp) |
| --- | --- |
| ![Painel Bastidores do SEO](docs/bastidores.webp) | ![Três telas no celular](docs/celular.webp) |

## Tecnologias

Node.js sem dependências (gerador estático), HTML, CSS e JavaScript sem framework, JSON-LD (schema.org), SVG e Cloudflare Workers (arquivos estáticos). Fontes Bricolage Grotesque e DM Sans, hospedadas no próprio site.

## Resultado

Medido em 25/12/2026, no computador de desenvolvimento:

- 10 páginas, 30 blocos JSON-LD e 9 endereços no sitemap, sem erros no validador do projeto.
- 8 de 8 testes de fluxo aprovados: reserva, datas, capacidade, consentimento, painel e página 404.
- Contraste WCAG AA nos 705 textos medidos; outros 38, sobre imagem ou degradê, foram conferidos só a olho.
- Nenhuma página com rolagem lateral entre 320 e 1600 px.

Uma ressalva: desde 2023 o Google mostra FAQ em destaque só para sites de governo e de saúde. A marcação ajuda buscadores e IAs a entender o conteúdo, mas não garante o destaque.

## Como rodar

Precisa só do [Node.js](https://nodejs.org) 22 ou mais novo. Não há nada para instalar.

```bash
node gerar.mjs                 # gera o site em public/
node servidor.mjs              # abre em http://localhost:8080
node ferramentas/validar.mjs   # auditoria de SEO técnico
node ferramentas/capturas.mjs  # capturas + testes do fluxo (usa Edge ou Chrome)
node ferramentas/imagens.mjs   # refaz logo, capas dos artigos e imagens das suítes
```

Para ver o fluxo completo: escolha datas na página inicial, clique em **Consultar**, envie o pedido e abra **Bastidores → Medição e UTM**.

Os dados ficam em `src/dados.mjs`. Para produção, troque os IDs de medição, mude `medicao.modo` para `producao`, ajuste `SITE.url` e ligue o formulário a um serviço de envio. Publicação: `node gerar.mjs` e `npx wrangler deploy`.

## Estrutura

```text
gerar.mjs            gera public/ (páginas, sitemap, robots, llms.txt)
servidor.mjs         servidor local
src/dados.mjs        dados do negócio
src/artigos.mjs      artigos do guia de viagem
src/layout.mjs       head, cabeçalho, rodapé, FAQ e JSON-LD
src/paginas.mjs      conteúdo das páginas e lista do painel
src/estaticos/       CSS, JS, fontes, imagens e _headers
src/imagens/         cenas SVG e modelo das imagens geradas
ferramentas/         validador, capturas e gerador de imagens
```

## Licença

Código sob a licença [MIT](LICENSE). As fontes têm licença própria (SIL OFL), em `src/estaticos/fontes/`.

---

Feito por **Roberto Belchior** · [Bit & Traço](https://any.bittracos.workers.dev)
