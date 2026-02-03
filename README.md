# WaitlistPro

A SaaS platform for creating beautiful waitlist landing pages with viral referral systems. Build your audience before you launch.

## Features

- **Beautiful Landing Pages** - Create stunning waitlist pages in minutes with customizable colors, text, and branding
- **Viral Referral System** - Built-in referral tracking that encourages sharing and grows your list exponentially
- **Analytics Dashboard** - Track signups, referrals, and growth in real-time
- **CSV Export** - Export your subscriber data anytime
- **Multiple Campaigns** - Manage multiple waitlist campaigns from one dashboard
- **API Access** - Integrate with your existing tools

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Authentication**: NextAuth.js
- **Database**: JSON file-based (easily swappable to PostgreSQL/MySQL)
- **Charts**: Recharts

## Getting Started

1. Clone the repository:
```bash
git clone <your-repo-url>
cd waitlist-pro
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables

Create a `.env` file with the following:

```env
NEXTAUTH_SECRET="your-secret-key"
NEXTAUTH_URL="http://localhost:3000"
DATABASE_URL="file:./dev.db"
```

## Monetization

This app is designed with monetization in mind:

- **Free Tier**: 1 campaign, 100 subscribers
- **Pro ($19/mo)**: Unlimited campaigns, 10K subscribers, custom branding
- **Business ($79/mo)**: Unlimited everything, API access, custom domain

## Deployment

Deploy easily to Vercel:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

## License

MIT
