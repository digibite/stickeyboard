# ⚡ Quick Start Guide

Get Stickeyboard running locally in under 10 minutes!

## Prerequisites

- Node.js 18+ installed
- Git installed
- A terminal/command line

## 1. Clone & Install (2 minutes)

\`\`\`bash
git clone <your-repo-url>
cd stickeyboard
npm install
\`\`\`

## 2. Quick Setup with Free Services (5 minutes)

### Clerk (Free - Authentication)

1. Go to [clerk.com](https://clerk.com) → Sign up (free)
2. Create new application → Enable Email
3. Copy these keys:
   \`\`\`
   NEXT*PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test*...
   CLERK*SECRET_KEY=sk_test*...
   \`\`\`

### Neon (Free - Database)

1. Go to [neon.tech](https://neon.tech) → Sign up (free)
2. Create new project
3. Copy connection string:
   \`\`\`
   DATABASE_URL=postgresql://...
   \`\`\`

### Stripe (Test Mode - Payments)

1. Go to [stripe.com](https://stripe.com) → Sign up (free)
2. Stay in test mode
3. Copy test keys:
   \`\`\`
   STRIPE*SECRET_KEY=sk_test*...
   NEXT*PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test*...
   \`\`\`
4. Create 3 products (use any prices for testing):
   - Pro Monthly → Copy price ID
   - Pro Yearly → Copy price ID
   - Lifetime → Copy price ID

### Resend (Free - Email)

1. Go to [resend.com](https://resend.com) → Sign up (free)
2. Get API key
3. Use default sender for testing:
   \`\`\`
   RESEND*API_KEY=re*...
   RESEND_FROM_EMAIL=onboarding@resend.dev
   \`\`\`

## 3. Create .env.local File (2 minutes)

Create \`.env.local\` in root directory:

\`\`\`env

# Clerk

NEXT*PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test*...
CLERK*SECRET_KEY=sk_test*...
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard

# Database

DATABASE_URL=postgresql://...

# Stripe

STRIPE*SECRET_KEY=sk_test*...
NEXT*PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test*...
STRIPE*WEBHOOK_SECRET=whsec*... # Get this later
STRIPE*PRICE_ID_PRO_MONTHLY=price*...
STRIPE*PRICE_ID_PRO_YEARLY=price*...
STRIPE*PRICE_ID_LIFETIME=price*...

# Resend

RESEND*API_KEY=re*...
RESEND_FROM_EMAIL=onboarding@resend.dev

# App Config

NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME=Stickeyboard
ADMIN_EMAIL=your-email@example.com # Use same as Clerk signup
\`\`\`

## 4. Setup Database (1 minute)

\`\`\`bash
npm run db:push
\`\`\`

## 5. Run the App! (30 seconds)

\`\`\`bash
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) 🎉

## 🎯 Test the App

1. **Sign Up**: Click "Get Started" → Sign up with email
2. **Create Board**: Click "New Board" in dashboard
3. **Add Notes**: Click "Add Note" → Drag notes around
4. **Change Colors**: Click ⋮ on note → Pick color
5. **Try Dark Mode**: Toggle theme in header

## 💳 Test Payments (Optional)

To test Stripe checkout:

1. Click "Billing" in sidebar
2. Click "Subscribe Now" on any plan
3. Use Stripe test card: `4242 4242 4242 4242`
4. Any future date for expiry
5. Any 3 digits for CVC

## 🐛 Troubleshooting

### Build Errors?

\`\`\`bash

# Delete and reinstall

rm -rf node_modules
npm install
\`\`\`

### Database Connection Failed?

- Check `DATABASE_URL` is correct
- Ensure Neon database is active

### Clerk Error?

- Verify API keys are correct
- Check Clerk dashboard shows application

### Can't See Admin Dashboard?

- Ensure `ADMIN_EMAIL` in .env matches your Clerk signup email
- Visit `/admin` after signing in

## 📚 Next Steps

- **Read README.md** for full documentation
- **Check DEPLOYMENT.md** for production deployment
- **Setup Webhooks** for Stripe and Clerk (see README)
- **Customize** colors, branding, pricing

## 🆘 Need Help?

- Check existing issues on GitHub
- Review documentation files
- Contact support@stickeyboard.app

---

**You're all set! Start building amazing sticky note boards! 📝✨**






