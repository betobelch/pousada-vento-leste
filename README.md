# Pousada Vento Leste (site demonstrativo de SEO técnico)

Site de portfólio de uma pousada em Itacaré (BA) que mostra, funcionando, SEO técnico para hotelaria: dados da pousada em JSON-LD, FAQ, páginas de serviço com marcação (suítes com preço e passeios), três artigos otimizados para Google e assistentes de IA, pedido de reserva com UTM e conversão, sitemap e validação.

> ⚠️ **Pousada fictícia.** A pousada, as pessoas, os preços, os telefones (`90000-0000`), os e-mails (`.example`) e o endereço são inventados. Os artigos citam lugares reais de Itacaré, mas são conteúdo ilustrativo. Os formulários não enviam nada: os dados ficam só no navegador de quem testa.

## O que a demo comprova

| Item | Onde ver |
|---|---|
| Dados da pousada em todo o site | `Organization` + `BedAndBreakfast` com endereço, check-in/out, quartos, comodidades, idiomas e faixa de preço (`src/layout.mjs` → `schemaInstitucional`). |
| FAQ com dados estruturados em 4 páginas | Início, Suítes, Experiências e Reservas. Texto visível e `FAQPage` saem do mesmo dado. |
| Páginas de serviço com marcação | `/suites`: `HotelRoom` + `Product` com capacidade, cama, área e `Offer` por diária. `/experiencias`: `ItemList` de `TouristTrip`. |
| Três artigos otimizados | `/blog/...`: `BlogPosting` com autora, datas de publicação/atualização, imagens 16:9, 4:3 e 1:1, `BreadcrumbList`, “Resposta rápida” no topo, sumário e links internos. |
| Pedido de reserva com UTM e conversão | `/reservas`: datas validadas (sem passado, saída depois da entrada), capacidade da suíte, estimativa ao vivo. GA4 recebe `generate_lead` com `value` em BRL; Meta recebe `Lead`. A origem (UTM) segue em campos ocultos. |
| Sitemap, robots.txt e llms.txt | Gerados por `gerar.mjs`; nos artigos, o `lastmod` usa a data de atualização. |
| Consentimento (LGPD) | GA4 com Consent Mode v2 e Pixel só depois do “Aceitar”. |
| Validação | `ferramentas/validar.mjs` + botão “Testar no Google” no painel. |

**Painel “Bastidores do SEO”** (canto inferior esquerdo): lista do que foi entregue, blocos JSON-LD da página com checagens, eventos de medição em tempo real, origem gravada e gerador de links com UTM. É recurso só da demonstração.

Ressalvas: o Google mostra FAQ em destaque só para sites de governo e saúde desde 2023 (a marcação continua útil para buscadores e IAs); em modo `demonstracao`, GA4 e Pixel não carregam: troque os IDs e o modo em `src/dados.mjs` para produção.

## Como usar

Precisa só do [Node.js](https://nodejs.org) 22 ou mais novo. Não há dependências.

```bash
node gerar.mjs                 # gera o site em public/
node servidor.mjs              # abre em http://localhost:8080
node ferramentas/validar.mjs   # auditoria de SEO técnico
node ferramentas/capturas.mjs  # capturas em capturas/ + testes do fluxo (usa Edge ou Chrome)
node ferramentas/imagens.mjs   # refaz logo, capas dos artigos e imagens das suítes (cenas em src/imagens/cenas.mjs)
```

Roteiro sugerido: na página inicial, escolha datas e clique em **Consultar**; a reserva abre preenchida. Escolha o Bangalô, envie e abra **Bastidores → Medição e UTM** para ver o `generate_lead` com o valor estimado. Depois abra um artigo e mostre **Dados estruturados**.

## No WordPress

Suítes e passeios viram tipos de post (ACF ou Pods) com o JSON-LD no template; artigos usam o schema de artigo do Rank Math/Yoast com autora e imagens nas três proporções; o pedido de reserva vira um formulário (WPForms/Gravity) com campos ocultos de UTM; GA4 e Pixel via Site Kit ou GTM com plugin de consentimento.

## Publicação

Site estático em `public/`, com `wrangler.jsonc` pronto para Cloudflare Workers (`node gerar.mjs` e depois `npx wrangler deploy`). O endereço público está em `SITE.url` (`src/dados.mjs`).
