# 🚀 Deployment Guide

This guide will help you deploy Stickeyboard to production.

## Prerequisites

Before deploying, make sure you have:

- ✅ A Vercel account
- ✅ A Neon Postgres database (production)
- ✅ Clerk account with production environment
- ✅ Stripe account with production keys
- ✅ Resend account with verified domain
- ✅ Custom domain (optional but recommended)

## Step-by-Step Deployment

### 1. Prepare Your Repository

\`\`\`bash

# Ensure all changes are committed

git add .
git commit -m "Ready for deployment"
git push origin main
\`\`\`

### 2. Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "Add New Project"
3. Import your GitHub repository
4. Configure project settings:
   - Framework Preset: Next.js
   - Root Directory: ./
   - Build Command: (leave default)
   - Output Directory: (leave default)

### 3. Configure Environment Variables

Add these environment variables in Vercel project settings:

#### Clerk

\`\`\`
NEXT*PUBLIC_CLERK_PUBLISHABLE_KEY=pk_live*...
CLERK*SECRET_KEY=sk_live*...
NEXT*PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard
CLERK_WEBHOOK_SECRET=whsec*...
\`\`\`

#### Database

\`\`\`
DATABASE_URL=postgresql://...@...neon.tech/...
\`\`\`

#### Stripe

\`\`\`
STRIPE*SECRET_KEY=sk_live*...
NEXT*PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live*...
STRIPE*WEBHOOK_SECRET=whsec*...
STRIPE*PRICE_ID_PRO_MONTHLY=price*...
STRIPE*PRICE_ID_PRO_YEARLY=price*...
STRIPE*PRICE_ID_LIFETIME=price*...
\`\`\`

#### Resend

\`\`\`
RESEND*API_KEY=re*...
RESEND_FROM_EMAIL=noreply@yourdomain.com
\`\`\`

#### App Config

\`\`\`
NEXT_PUBLIC_APP_URL=https://yourdomain.com
NEXT_PUBLIC_APP_NAME=Stickeyboard
ADMIN_EMAIL=admin@yourdomain.com
\`\`\`

#### Optional

\`\`\`
OPENAI*API_KEY=sk-...
BLOB_READ_WRITE_TOKEN=vercel_blob_rw*...
\`\`\`

### 4. Deploy Database

\`\`\`bash

# Generate migrations

npm run db:generate

# Push to production database

npm run db:push

# Optional: Seed production data

npm run db:seed
\`\`\`

### 5. Configure Webhooks

#### Stripe Webhook

1. Go to Stripe Dashboard → Developers → Webhooks
2. Click "Add endpoint"
3. Endpoint URL: \`https://yourdomain.com/api/stripe/webhook\`
4. Select events:
   - \`checkout.session.completed\`
   - \`customer.subscription.updated\`
   - \`customer.subscription.deleted\`
   - \`invoice.payment_failed\`
5. Copy the signing secret to \`STRIPE_WEBHOOK_SECRET\`

#### Clerk Webhook

1. Go to Clerk Dashboard → Webhooks
2. Add endpoint: \`https://yourdomain.com/api/webhooks/clerk\`
3. Subscribe to events:
   - \`user.created\`
   - \`user.updated\`
   - \`user.deleted\`
4. Copy the signing secret to \`CLERK_WEBHOOK_SECRET\`

### 6. Configure Clerk Production Settings

1. Go to Clerk Dashboard
2. Switch to production environment
3. Update redirect URLs:
   - Sign-in: \`https://yourdomain.com/sign-in\`
   - Sign-up: \`https://yourdomain.com/sign-up\`
   - After sign-in: \`https://yourdomain.com/dashboard\`
   - After sign-up: \`https://yourdomain.com/dashboard\`

### 7. Configure Custom Domain (Optional)

1. In Vercel project settings, go to "Domains"
2. Add your custom domain
3. Update DNS records as instructed
4. Wait for SSL certificate provisioning

### 8. Verify Email Domain (Resend)

1. Go to Resend Dashboard
2. Add your domain
3. Add DNS records (SPF, DKIM, DMARC)
4. Verify domain
5. Update \`RESEND_FROM_EMAIL\` to use your verified domain

### 9. Test Production Deployment

Test these critical flows:

- ✅ Sign up new user
- ✅ Create a board
- ✅ Add sticky notes
- ✅ Subscribe to Pro plan
- ✅ Billing portal access
- ✅ Email notifications
- ✅ Admin dashboard (if admin)

### 10. Post-Deployment Checklist

- [ ] All webhooks configured and tested
- [ ] Email sending works
- [ ] Payment flow works end-to-end
- [ ] Admin dashboard accessible
- [ ] Custom domain SSL active
- [ ] Analytics tracking active
- [ ] Error monitoring set up (optional: Sentry)
- [ ] Backup strategy in place

## Production Best Practices

### Security

- ✅ All secrets in environment variables (never in code)
- ✅ HTTPS enforced
- ✅ Rate limiting enabled (Vercel automatic)
- ✅ CORS properly configured
- ✅ Input validation on all endpoints

### Performance

- ✅ Database connection pooling
- ✅ Caching strategy for static content
- ✅ Image optimization enabled
- ✅ Bundle size monitoring

### Monitoring

- ✅ Vercel Analytics enabled
- ✅ Error logging (console errors go to Vercel logs)
- ✅ Performance monitoring
- ✅ Database query monitoring (Neon console)

### Backup

- ✅ Database: Neon provides automatic backups
- ✅ Consider additional backup strategy for critical data

## Troubleshooting

### Build Fails

- Check build logs in Vercel
- Ensure all dependencies are in \`package.json\`
- Verify TypeScript compilation locally

### Database Connection Issues

- Verify \`DATABASE_URL\` is correct
- Check Neon database is active
- Ensure IP allowlist includes Vercel IPs (usually automatic)

### Webhook Issues

- Check webhook signing secrets are correct
- Verify webhook URLs are publicly accessible
- Check webhook logs in Stripe/Clerk dashboards

### Email Not Sending

- Verify Resend domain is verified
- Check \`RESEND_FROM_EMAIL\` uses verified domain
- Review Resend dashboard for delivery issues

## Rollback Plan

If something goes wrong:

1. **Quick Rollback:**

   - In Vercel, go to Deployments
   - Find last working deployment
   - Click "..." → "Promote to Production"

2. **Fix Issues:**
   - Make fixes in development
   - Test thoroughly
   - Deploy again

## Support

If you encounter issues:

- Check Vercel deployment logs
- Review Neon database logs
- Check Stripe/Clerk dashboards
- Contact support@stickeyboard.app

---

🎉 Congratulations! Your Stickeyboard instance is now live!






