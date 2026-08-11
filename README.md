# CROPA FEST — Site oficial

Landing page de venda de ingressos da CROPA FEST. Next.js 14 (App Router) + TypeScript + Tailwind CSS.

## Rodando localmente

```bash
npm install
npm run dev
```

Abra http://localhost:3000

## Colocando a imagem de fundo (hero)

Substitua o arquivo **`public/hero.png`** pela imagem/flyer oficial da CROPA FEST.
Um placeholder já está no lugar só para o layout não quebrar — troque por uma imagem
em alta resolução (recomendado: pelo menos 1600×2000px, retrato, para ficar boa no
celular também). Não é necessário mexer em nenhum código: o componente `Hero`
(`components/Hero.tsx`) já busca a imagem em `/public/hero.png` automaticamente.

## Estrutura do projeto

```
app/
  layout.tsx        → fontes, metadata
  page.tsx           → monta a página inteira
  globals.css         → estilos globais, glass card, ticket stub
components/
  Navbar.tsx
  Hero.tsx
  EventInfo.tsx
  PurchaseFlow.tsx    → orquestra o fluxo de compra (estado dos 3 passos)
  TicketSelector.tsx  → passo 1: quantidade
  Checkout.tsx        → passo 2: nomes + WhatsApp
  PixPayment.tsx       → passo 3: chave Pix + copiar
  WhatsAppConfirmation.tsx → envio do comprovante + status do pedido
  FAQ.tsx
  Footer.tsx
  MobileCTA.tsx        → botão fixo no rodapé (mobile)
public/
  hero.png             → imagem de fundo do hero (troque pela oficial)
```

## O que já está pronto

- Fluxo completo: quantidade → nomes dos participantes → WhatsApp → Pix → envio do
  comprovante → tela de status "aguardando confirmação".
- Cálculo automático do total (R$15 × quantidade).
- Botão "Copiar chave Pix" com feedback visual.
- Botão do WhatsApp que abre com a mensagem já preenchida (nomes, quantidade, valor).
- Validação simples de nome e WhatsApp antes de avançar.
- 100% responsivo, com botão fixo de compra no mobile.
- Sem dados inventados: endereço exato, atrações, DJs e redes sociais não foram
  incluídos — adicione quando tiver essa informação (ex: dentro de `EventInfo.tsx`
  ou `Footer.tsx`).

## Publicando na Vercel

1. Suba este projeto para um repositório no GitHub.
2. Em https://vercel.com, clique em **New Project** e importe o repositório.
3. Framework preset: **Next.js** (detectado automaticamente). Não é necessário
   configurar variáveis de ambiente.
4. Clique em **Deploy**.

## Chave Pix e WhatsApp

- Chave Pix: `09261815561` (em `components/PixPayment.tsx`)
- WhatsApp: `+55 71 99185-0295` (em `components/WhatsAppConfirmation.tsx`)

Para alterar qualquer um dos dois, edite a constante no topo do respectivo arquivo.

## Painel administrativo (`/admin`)

Acesse **`/admin`** para trocar **Data**, **Local** e **Preço do ingresso** direto pelo
navegador, sem precisar editar código. O site inteiro (hero, seção "sobre", seletor de
ingressos, FAQ, rodapé, botão fixo do celular) atualiza automaticamente com os novos valores.

**Senha padrão:** `cropafest2026`

**Troque a senha antes de publicar!** Defina a variável de ambiente `ADMIN_PASSWORD`:

```bash
# rodando localmente, crie um arquivo .env.local na raiz do projeto:
ADMIN_PASSWORD=sua-senha-aqui
```

Na Vercel: Project Settings → Environment Variables → adicione `ADMIN_PASSWORD`.

### ⚠️ Importante sobre onde os dados ficam salvos

O painel salva as informações em `data/event.json`, um arquivo no próprio servidor.
- **Rodando localmente ou em um servidor Node tradicional (VPS):** funciona perfeitamente,
  as alterações persistem normalmente.
- **Na Vercel (ambiente serverless):** o sistema de arquivos é read-only em produção, então
  uma alteração feita pelo painel pode não persistir depois de um novo deploy (e, em alguns
  casos, pode não valer para todos os visitantes ao mesmo tempo). Para produção na Vercel,
  o ideal é trocar `lib/eventConfig.ts` por um banco de dados simples como
  [Vercel KV](https://vercel.com/docs/storage/vercel-kv) ou
  [Upstash Redis](https://upstash.com/) — a função `getEventConfig`/`saveEventConfig` foi
  isolada nesse único arquivo exatamente para facilitar essa troca depois, sem precisar
  mexer no resto do site.

### O que o painel NÃO altera

O banner (`public/hero.png`) já tem a data e o preço desenhados na própria imagem. Editar o
painel atualiza os textos do site, mas não a arte do banner — para isso, é preciso gerar um
novo banner e substituir o arquivo.
