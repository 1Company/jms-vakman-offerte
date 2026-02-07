# ⚡ SnelOfferte - Offertes in 5 Minuten

Professionele offertes maken onderweg voor loodgieters, elektriciens, schilders en vakmensen.

## Features

- **Templates per vakgebied** - Loodgieter, elektricien, schilder, etc.
- **Snel items toevoegen** - Voorgedefinieerde regels met prijzen
- **Direct delen** - WhatsApp, email of link kopiëren
- **Online acceptatie** - Klant kan digitaal goedkeuren
- **Automatische BTW** - Altijd correct berekend

## Demo

- Homepage: `/`
- Nieuwe offerte: `/offerte/new`
- Overzicht: `/admin`

## Tech Stack

- Next.js 14 + TypeScript
- Tailwind CSS
- Prisma + SQLite

## Installatie

```bash
git clone https://github.com/1Company/jms-vakman-offerte.git
cd jms-vakman-offerte
npm install
npx prisma db push
npm run dev
```

## Deployment

1. Push naar GitHub
2. Connect met Vercel
3. Voeg `DATABASE_URL` toe
4. Deploy!

## Licentie

MIT - Gemaakt door JMS 🎩
