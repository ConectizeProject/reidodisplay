# Rei do Display

Réplica pública em Next.js do site [reidodisplay.com.br](https://www.reidodisplay.com.br/).

Catálogo estático extraído do LojaMestre. Sem login e sem carrinho. Preços sob consulta via WhatsApp.

## Rodar localmente

```bash
npm install
npm run scrape   # só se precisar regenerar content/catalog.json
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## O que já funciona

- Home, categorias, subcategorias e ~882 produtos nas URLs originais
- Busca (`/busca?chaves=...`)
- Contato, páginas institucionais e galeria
- Favicon / apple-touch
- 404 no visual do site atual
- Redirects de `default.asp`, `contato.asp`, `busca.asp`, `produtos.asp?produto=ID`

## Scripts

| Comando | Uso |
|---------|-----|
| `npm run dev` | desenvolvimento |
| `npm run build` | build de produção |
| `npm start` | sobe o build |
| `npm run scrape` | reextrai o catálogo do site atual |

## Deploy

- GitHub: [ConectizeProject/reidodisplay](https://github.com/ConectizeProject/reidodisplay) (branch `main`)
- Vercel (time Conectize): projeto `reidodisplay` — push em `main` dispara produção
- Produção: [https://reidodisplay.vercel.app](https://reidodisplay.vercel.app)

## Próximos passos

Apontar o domínio no Registro.br (preservando e-mail). Detalhes em [docs/dns-registro-br.md](docs/dns-registro-br.md).
