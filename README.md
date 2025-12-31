# 📝 Stickeyboard - Beautiful Sticky Notes SaaS

A modern, full-featured sticky notes application built with Next.js 15, designed to compete with and outperform thestickyapp.com. Built for teams and individuals who want beautiful, powerful note-taking and organization.

![Stickeyboard](https://via.placeholder.com/1200x630/667eea/ffffff?text=Stickeyboard)

## ✨ Features

### Core Features

- 📋 **Unlimited Sticky Notes** - Create as many notes as you need
- 🎨 **Beautiful Design** - Modern, clean UI with smooth animations
- 🖱️ **Drag & Drop** - Intuitive note positioning
- 🎨 **Custom Colors** - 7 preset colors + custom colors (Pro)
- 🏷️ **Tags & Organization** - Organize notes with tags
- 📌 **Pin Important Notes** - Keep important notes at the top
- 💾 **Auto-save** - Never lose your work
- 🌓 **Dark Mode** - Beautiful light and dark themes
- 📱 **Responsive Design** - Works on all devices

### Collaboration Features

- 👥 **Real-time Collaboration** - Work together in real-time
- 🔗 **Share Boards** - Share via link with permissions
- 👀 **Public Boards** - Optional view-only public boards
- ✉️ **Email Invitations** - Invite team members via email

### Pro Features

- 🤖 **AI Smart Search** - Find notes instantly with AI
- 📊 **AI Summaries** - Get AI-powered summaries of your boards
- 📤 **Export Options** - Export as PDF, PNG, or JSON
- 🔌 **API Access** - RESTful API for mobile and integrations
- 🚀 **Unlimited Boards** - No limits on board creation

### SaaS Features

- 🔐 **Authentication** - Powered by Clerk (Email, Google, GitHub)
- 💳 **Subscription Billing** - Stripe integration
- 📧 **Email Notifications** - Welcome, payment, trial ending emails
- 👨‍💼 **Admin Dashboard** - User management, analytics, revenue tracking
- 🎯 **Feature Flags** - Easy feature rollout control
- 📈 **Analytics** - Vercel Analytics integration

## 🛠️ Tech Stack

- **Framework:** Next.js 15 (App Router, TypeScript)
- **Database:** Neon Postgres
- **ORM:** Drizzle ORM
- **Authentication:** Clerk
- **Payments:** Stripe
- **Email:** Resend
- **Styling:** Tailwind CSS + shadcn/ui
- **Icons:** Lucide React
- **Animations:** Framer Motion
- **Hosting:** Vercel

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- Node.js 18+
- npm or yarn or pnpm
- A Neon Postgres database
- Accounts for: Clerk, Stripe, Resend, Vercel

## 🚀 Getting Started

### 1. Clone the repository

\`\`\`bash
git clone https://github.com/yourusername/stickeyboard.git
cd stickeyboard
\`\`\`

### 2. Install dependencies

\`\`\`bash
npm install

# or

yarn install

# or

pnpm install
\`\`\`

### 3. Set up environment variables

Create a \`.env.local\` file in the root directory:

\`\`\`env

# Clerk Authentication

NEXT*PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test*...
CLERK*SECRET_KEY=sk_test*...
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard

# Neon Database

DATABASE_URL=postgresql://user:password@host/database

# Stripe

STRIPE*SECRET_KEY=sk_test*...
NEXT*PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test*...
STRIPE*WEBHOOK_SECRET=whsec*...
STRIPE*PRICE_ID_PRO_MONTHLY=price*...
STRIPE*PRICE_ID_PRO_YEARLY=price*...
STRIPE*PRICE_ID_LIFETIME=price*...

# Resend

RESEND*API_KEY=re*...
RESEND_FROM_EMAIL=noreply@yourdomain.com

# OpenAI (Optional - for AI features)

OPENAI_API_KEY=sk-...

# Vercel Blob (Optional - for file uploads)

BLOB*READ_WRITE_TOKEN=vercel_blob_rw*...

# App Config

NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME=Stickeyboard

# Admin Email (for admin dashboard access)

ADMIN_EMAIL=admin@yourdomain.com
\`\`\`

### 4. Set up the database

Generate and run database migrations:

\`\`\`bash
npm run db:generate
npm run db:push
\`\`\`

Optional: Seed the database with sample data:

\`\`\`bash
npm run db:seed
\`\`\`

### 5. Set up Stripe

1. Create a Stripe account at [stripe.com](https://stripe.com)
2. Create three products:
   - Pro Monthly ($3.99/month)
   - Pro Yearly ($39.99/year)
   - Lifetime ($44.99 one-time)
3. Copy the Price IDs to your \`.env.local\`
4. Set up a webhook endpoint:
   - URL: \`https://yourdomain.com/api/stripe/webhook\`
   - Events: \`checkout.session.completed\`, \`customer.subscription.updated\`, \`customer.subscription.deleted\`, \`invoice.payment_failed\`
   - Copy the webhook secret to \`STRIPE_WEBHOOK_SECRET\`

### 6. Set up Clerk

1. Create a Clerk account at [clerk.com](https://clerk.com)
2. Create a new application
3. Enable Email, Google, and GitHub authentication
4. Copy the API keys to your \`.env.local\`
5. Configure redirect URLs in Clerk dashboard

### 7. Set up Resend

1. Create a Resend account at [resend.com](https://resend.com)
2. Add and verify your domain
3. Create an API key
4. Copy the API key to your \`.env.local\`

### 8. Run the development server

\`\`\`bash
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🚢 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository in Vercel
3. Add all environment variables from your \`.env.local\`
4. Deploy!

### Post-Deployment Steps

1. **Update Clerk URLs:** Set production URLs in Clerk dashboard
2. **Update Stripe Webhook:** Create production webhook endpoint
3. **Configure Domain:** Point your custom domain to Vercel
4. **Verify Resend:** Ensure your email domain is verified
5. **Set Admin Email:** Update \`ADMIN_EMAIL\` to your email

## 📱 Mobile API Endpoints

The application includes REST API endpoints for mobile app integration:

### Authentication

- \`GET /api/mobile/auth\` - Get authenticated user

### Boards

- \`GET /api/mobile/boards\` - List all boards
- \`POST /api/mobile/boards\` - Create board
- \`GET /api/mobile/boards/[id]\` - Get board with notes
- \`PUT /api/mobile/boards/[id]\` - Update board
- \`DELETE /api/mobile/boards/[id]\` - Delete board

### Notes

- \`POST /api/mobile/notes\` - Create note
- \`PUT /api/mobile/notes/[id]\` - Update note
- \`DELETE /api/mobile/notes/[id]\` - Delete note

### Subscription

- \`GET /api/mobile/subscription\` - Get subscription status

All endpoints require Clerk authentication token in headers.

## 🏗️ Project Structure

\`\`\`
stickeyboard/
├── app/ # Next.js App Router
│ ├── (admin)/ # Admin routes
│ ├── (dashboard)/ # Dashboard routes
│ ├── api/ # API routes
│ ├── board/ # Board viewer
│ └── ... # Landing, legal pages
├── components/ # React components
│ ├── board/ # Board & sticky note components
│ ├── dashboard/ # Dashboard components
│ ├── landing/ # Landing page components
│ ├── admin/ # Admin components
│ ├── billing/ # Billing components
│ ├── ui/ # shadcn/ui components
│ └── providers/ # Context providers
├── actions/ # Server actions
├── db/ # Database
│ ├── schema.ts # Drizzle schema
│ └── index.ts # Database client
├── lib/ # Utilities
│ ├── auth.ts # Auth helpers
│ ├── stripe.ts # Stripe config
│ ├── email.ts # Email templates
│ ├── export.ts # Export utilities
│ └── utils.ts # General utilities
└── public/ # Static assets
\`\`\`

## 🎯 Pricing Plans

### Free Plan

- Up to 3 boards
- Unlimited sticky notes
- Basic colors
- Export to JSON

### Pro Plan ($3.99/month or $39.99/year)

- Unlimited boards
- Custom colors
- Advanced search
- Real-time collaboration
- Export PDF/PNG/JSON
- AI features
- Priority support

### Lifetime Plan ($44.99 one-time)

- All Pro features
- Lifetime access
- Founder badge

## 👨‍💼 Admin Dashboard

Access the admin dashboard at \`/admin\` (requires \`ADMIN_EMAIL\` to match your Clerk email).

Features:

- User management
- Revenue analytics
- Usage metrics
- Recent signups
- Subscription overview

## 🔒 Security

- All data encrypted at rest and in transit
- Stripe handles all payment data (PCI compliant)
- Clerk manages authentication (SOC 2 certified)
- GDPR compliant data handling
- User data deletion support

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- [shadcn/ui](https://ui.shadcn.com/) for beautiful components
- [Clerk](https://clerk.com) for authentication
- [Stripe](https://stripe.com) for payments
- [Resend](https://resend.com) for email
- [Neon](https://neon.tech) for database
- [Vercel](https://vercel.com) for hosting

## 📞 Support

- Email: support@stickeyboard.app
- Documentation: [docs.stickeyboard.app](https://docs.stickeyboard.app)
- Twitter: [@stickeyboard](https://twitter.com/stickeyboard)

## 🗺️ Roadmap

- [ ] Mobile apps (iOS & Android)
- [ ] Browser extensions (Chrome, Firefox)
- [ ] Desktop apps (Electron)
- [ ] Advanced templates
- [ ] Team workspaces
- [ ] Webhooks & integrations
- [ ] Advanced analytics
- [ ] Custom domains for public boards

---

Built with ❤️ by the Stickeyboard Team
