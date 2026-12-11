# DNS no Registro.br

## Estado na Vercel (atualizado)

Projeto: `reidodisplay` (team `conectize-project`)

| Host | Na Vercel | Verificado | DNS |
| --- | --- | --- | --- |
| `www.reidodisplay.com.br` | sim (produção canônica) | sim | **misconfigured** até apontar DNS |
| `reidodisplay.com.br` | sim (redirect 308 → `www`) | sim | **misconfigured** até apontar DNS |
| `reidodisplay.vercel.app` | sim | sim | OK (preview/produção Vercel) |

Registros recomendados pela API Vercel (`get_domain_config`, 2026-12-11):

| Tipo | Host | Valor | Uso |
| --- | --- | --- | --- |
| `A` | `@` (ápice) | `216.150.1.1` | preferido (rank 1) |
| `A` | `@` (ápice) | `216.150.16.1` | preferido (rank 1, segundo IP) |
| `A` | `@` (ápice) | `76.76.21.21` | alternativo (rank 2) |
| `CNAME` | `www` | `ce015adaacac06aa.vercel-dns-016.com` | preferido (rank 1, específico do projeto) |
| `CNAME` | `www` | `cname.vercel-dns.com` | alternativo (rank 2) |

No Registro.br basta **um** conjunto estável: preferir os rank 1; se a UI só aceitar um `A` no ápice, use `76.76.21.21` + CNAME genérico `cname.vercel-dns.com` (ainda aceito pela Vercel).

## Situação atual do domínio (antes da troca)

- Nameservers (RDAP Registro.br): `ns1.lojamestre.com` e `ns2.lojamestre.com` (IPs `209.126.106.155` e `50.30.36.21`)
- Em 2026-12-11 esses NS estavam **recusando/timeout** (resolvers públicos retornam `SERVFAIL`) — a zona LojaMestre não responde; o site custom domain não resolve
- Preview Vercel: `https://reidodisplay.vercel.app` → HTTP 200
- Custom: `https://www.reidodisplay.com.br` / ápice → sem resolução DNS
- E-mail (valores históricos da zona LojaMestre; **preservar** ao migrar):
  - MX `mail.reidodisplay.com.br` → host `209.126.106.155`
  - Também em `209.126.106.155`: `ftp`, `webmail`, `cpanel`, `autodiscover`
  - SPF (TXT no ápice): copiar o valor **integral** do painel LojaMestre / backup da zona **antes** de trocar NS (não foi possível ler via dig enquanto os NS estavam down)

## Ordem segura (Registro.br)

1. Deploy já validado em `https://reidodisplay.vercel.app`.
2. Domínios já adicionados na Vercel (`www` canônico + ápice → `www` 308).
3. No Registro.br, alterar servidores DNS para os do próprio Registro.br (publicar zona editável).
4. **Criar primeiro** os registros de e-mail e serviços (não mexer neles depois):
   - `A` `mail` → `209.126.106.155`
   - `MX` `@` → `mail.reidodisplay.com.br` (prioridade como na zona atual, tipicamente `0` ou `10`)
   - `TXT` `@` → SPF copiado integralmente da zona antiga
   - `A` `ftp` → `209.126.106.155`
   - `A` `webmail` → `209.126.106.155`
   - `A` `cpanel` → `209.126.106.155`
   - `A` `autodiscover` → `209.126.106.155`
5. Só então apontar o site:
   - `A` `@` → `216.150.1.1` e `216.150.16.1` (ou só `76.76.21.21`)
   - `CNAME` `www` → `ce015adaacac06aa.vercel-dns-016.com` (ou `cname.vercel-dns.com`)
6. Aguardar propagação; na Vercel o `misconfigured` deve sumir. Testar e-mail (`contato@reidodisplay.com.br`) e HTTPS em `www`.

## Checklist Registro.br — o que criar / alterar

**Alterar**

- [ ] Nameservers: de `ns1.lojamestre.com` / `ns2.lojamestre.com` → DNS do Registro.br
- [ ] `A` `@` → IPs Vercel (acima)
- [ ] `CNAME` `www` → alvo Vercel (acima)

**Criar (e-mail / serviços — se a zona nova nascer vazia)**

- [ ] `A` `mail` → `209.126.106.155`
- [ ] `MX` `@` → `mail.reidodisplay.com.br`
- [ ] `TXT` `@` → SPF antigo (valor completo)
- [ ] `A` `ftp` / `webmail` / `cpanel` / `autodiscover` → `209.126.106.155`

## O que NÃO mexer

- Não apague nem altere o **MX** nem o **A de `mail`** ao apontar o site.
- Não remova `ftp` / `webmail` / `cpanel` / `autodiscover` se ainda forem usados.
- Não troque só o site deixando a zona sem MX/SPF — a caixa de entrada cai.
- Não aponte nameservers para a Vercel (este projeto usa DNS externo / Registro.br).

## Observação

Não há login automatizado no Registro.br neste fluxo: a troca de NS e os registros acima são ação humana no painel. Depois da alteração, validar com `dig` / tela Domains da Vercel.
