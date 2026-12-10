# DNS no Registro.br

## Situação atual (antes da migração)

- Nameservers: `dns1.lojamestre.in` e `dns2.lojamestre.in`
- Site (A apex/www): `173.224.114.74`
- E-mail: MX `mail.reidodisplay.com.br` -> `209.126.106.155`
- Também em `209.126.106.155`: `ftp`, `webmail`, `cpanel`, `autodiscover`
- SPF (TXT): valor atual da zona LojaMestre (copiar integralmente antes de trocar NS)

## Ordem segura

1. Deploy do site na Vercel e validar em `*.vercel.app`.
2. No Registro.br, alterar servidores DNS para os do próprio Registro.br (publicar zona).
3. Criar primeiro os registros de e-mail e serviços (mail/ftp/webmail/cpanel/autodiscover + MX + SPF).
4. Só então apontar o site:
   - `A` `@` -> `76.76.21.21`
   - `CNAME` `www` -> `cname.vercel-dns.com`
5. Na Vercel, adicionar os domínios `reidodisplay.com.br` e `www.reidodisplay.com.br`.
6. Preferir canonical em `www` e redirecionar o ápice para `www`.
7. Testar e-mail (`contato@reidodisplay.com.br`) e o site em HTTPS.

## Observação

Não remova o MX nem o A de `mail` ao apontar o site. Trocar só o A/CNAME do site sem preservar o e-mail derruba a caixa de entrada.
