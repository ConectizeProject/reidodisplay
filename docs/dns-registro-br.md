# DNS → Vercel

Projeto Vercel: `reidodisplay` (team `conectize-project`).

**Ordem atual:** primeiro `reidodisplaybh.com.br`; `reidodisplay.com.br` depois.

---

## 1. Prioridade: `reidodisplaybh.com.br`

### Estado na Vercel

| Host | Na Vercel | Verificado | DNS |
| --- | --- | --- | --- |
| `www.reidodisplaybh.com.br` | sim (produção canônica) | sim | **misconfigured** até apontar DNS |
| `reidodisplaybh.com.br` | sim (redirect 308 → `www`) | sim | **misconfigured** até apontar DNS |
| `reidodisplay.vercel.app` | sim | sim | OK |

Registros recomendados pela API Vercel (`get_domain_config`, 2026-12-11):

| Tipo | Host | Valor | Uso |
| --- | --- | --- | --- |
| `A` | `@` (ápice) | `216.150.1.1` | preferido (rank 1) |
| `A` | `@` (ápice) | `216.150.16.1` | preferido (rank 1, segundo IP) |
| `A` | `@` (ápice) | `76.76.21.21` | alternativo (rank 2) |
| `CNAME` | `www` | `ce015adaacac06aa.vercel-dns-016.com` | preferido (rank 1) |
| `CNAME` | `www` | `cname.vercel-dns.com` | alternativo (rank 2) |

### Situação atual (antes da troca)

- Nameservers (RDAP): `seamus.ns.cloudflare.com` e `veronica.ns.cloudflare.com`
- DNS editável na **Cloudflare** (não na zona do Registro.br, enquanto esses NS permanecerem)
- Site atual: Cloudflare → hospedagem Brasil111 (HTTPS responde 404)
- Contato técnico RDAP: Victor Xavier (`vhvsites@gmail.com`)
- E-mail (**preservar**):
  - MX `@` → `_dc-mx.aea115965e07.reidodisplaybh.com.br` (prioridade `0`)
  - A desse host MX → `45.148.96.44`
  - SPF (TXT `@`): `v=spf1 +a +mx +ip4:45.148.96.44 include:spf.brasil111-7590.com.br ~all`
  - DMARC (TXT `_dmarc`): `v=DMARC1; p=none;`
  - DKIM (TXT `default._domainkey`): manter o valor RSA atual intacto
  - Subdomínios `mail` / `ftp` / `webmail` / `cpanel` / `autodiscover` hoje passam pelo proxy Cloudflare; se ainda forem usados no painel Brasil111, apontar o **origem** `45.148.96.44` (DNS only / sem proxy laranja) em vez de apagar

### Onde Victor age

Como os NS são Cloudflare, **altere os registros no painel DNS da Cloudflare**. No Registro.br só mexe se for trocar nameservers (não é necessário para apontar o site à Vercel).

### Checklist Cloudflare (preservando e-mail)

**Não mexer**

- [ ] MX `@` → `_dc-mx.aea115965e07.reidodisplaybh.com.br` (prio 0)
- [ ] A (ou CNAME) do host `_dc-mx.aea115965e07` → `45.148.96.44`
- [ ] TXT SPF `@` (valor acima)
- [ ] TXT `_dmarc` e `default._domainkey`
- [ ] Não apagar registros de e-mail ao limpar o site antigo

**Alterar (site → Vercel)**

- [ ] `A` `@` → `216.150.1.1` e `216.150.16.1` (ou só `76.76.21.21`); preferir **DNS only** (nuvem cinza) para o SSL da Vercel
- [ ] `CNAME` `www` → `ce015adaacac06aa.vercel-dns-016.com` (ou `cname.vercel-dns.com`); também DNS only
- [ ] Remover A/CNAME antigos do site que apontam só para a hospedagem/proxy do site antigo (sem tocar MX/SPF/DKIM)

**Opcional (só se quiser DNS no Registro.br)**

- [ ] No Registro.br: trocar NS Cloudflare → DNS do Registro.br
- [ ] Recriar **primeiro** MX + A do MX + SPF + DMARC + DKIM, depois A/CNAME Vercel

### Validação

1. `dig A reidodisplaybh.com.br` / `dig CNAME www.reidodisplaybh.com.br` batem com a Vercel
2. `dig MX` / SPF inalterados
3. Na Vercel, `misconfigured` some; HTTPS em `https://www.reidodisplaybh.com.br`
4. Testar envio/recebimento de e-mail do domínio

---

## 2. Depois: `reidodisplay.com.br`

| Host | Na Vercel | Verificado | DNS |
| --- | --- | --- | --- |
| `www.reidodisplay.com.br` | sim (canônico) | sim | **misconfigured** |
| `reidodisplay.com.br` | sim (308 → `www`) | sim | **misconfigured** |

- Nameservers atuais: `ns1.lojamestre.com` / `ns2.lojamestre.com` (em 2026-12-11: SERVFAIL / NS down)
- Mesmos A/CNAME Vercel da tabela acima (mesmo projeto)
- E-mail histórico LojaMestre: MX `mail.reidodisplay.com.br` → `209.126.106.155`; também `ftp` / `webmail` / `cpanel` / `autodiscover` nesse IP; SPF a copiar do painel/backup **antes** de trocar NS
- Fluxo futuro: publicar zona no Registro.br → criar e-mail primeiro → só então A `@` + CNAME `www` Vercel

---

## Observação

Sem login automatizado no Registro.br / Cloudflare neste fluxo: apontar DNS é ação humana. Domínios já estão no projeto Vercel; falta só o DNS externo.
