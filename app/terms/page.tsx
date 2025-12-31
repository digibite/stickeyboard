import { Header } from "@/components/landing/header";
import { Footer } from "@/components/landing/footer";

export const metadata = {
  title: "Terms of Service - Stickeyboard",
  description: "Terms of Service for Stickeyboard sticky notes application",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="container py-16 max-w-4xl">
        <h1 className="text-4xl font-bold mb-8">Terms of Service</h1>
        <p className="text-muted-foreground mb-8">
          Last updated: October 14, 2025
        </p>

        <div className="prose prose-slate max-w-none">
          <h2 className="text-2xl font-semibold mt-8 mb-4">
            1. Acceptance of Terms
          </h2>
          <p className="mb-4">
            By accessing and using Stickeyboard ("Service"), you accept and
            agree to be bound by the terms and provision of this agreement. If
            you do not agree to abide by the above, please do not use this
            service.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">2. Use License</h2>
          <p className="mb-4">
            Permission is granted to temporarily access and use the Service for
            personal and commercial purposes. This is the grant of a license,
            not a transfer of title, and under this license you may not:
          </p>
          <ul className="list-disc ml-6 mb-4">
            <li>Modify or copy the materials</li>
            <li>
              Use the materials for any commercial purpose without authorization
            </li>
            <li>
              Attempt to decompile or reverse engineer any software contained in
              the Service
            </li>
            <li>
              Remove any copyright or other proprietary notations from the
              materials
            </li>
            <li>
              Transfer the materials to another person or "mirror" the materials
              on any other server
            </li>
          </ul>

          <h2 className="text-2xl font-semibold mt-8 mb-4">3. User Accounts</h2>
          <p className="mb-4">
            When you create an account with us, you must provide accurate,
            complete, and current information. Failure to do so constitutes a
            breach of the Terms, which may result in immediate termination of
            your account.
          </p>
          <p className="mb-4">
            You are responsible for safeguarding the password and for all
            activities that occur under your account. You agree not to disclose
            your password to any third party.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">4. Subscriptions</h2>
          <p className="mb-4">
            Some parts of the Service are billed on a subscription basis. You
            will be billed in advance on a recurring and periodic basis (monthly
            or yearly). Billing cycles are set on a regular basis.
          </p>
          <p className="mb-4">
            A valid payment method is required to process the payment for your
            subscription. You shall provide accurate and complete billing
            information.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">5. Refunds</h2>
          <p className="mb-4">
            We offer a 14-day money-back guarantee for all paid plans. If you're
            not satisfied with the Service, you can request a full refund within
            14 days of purchase.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">6. Content</h2>
          <p className="mb-4">
            You retain all rights to your content. By uploading content to our
            Service, you grant us a worldwide, non-exclusive license to use,
            store, and display your content solely for the purpose of providing
            and improving the Service.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">
            7. Prohibited Uses
          </h2>
          <p className="mb-4">You may not use the Service:</p>
          <ul className="list-disc ml-6 mb-4">
            <li>In any way that violates any applicable law or regulation</li>
            <li>To transmit any malware or malicious code</li>
            <li>To impersonate or attempt to impersonate another user</li>
            <li>To engage in any activity that interferes with the Service</li>
          </ul>

          <h2 className="text-2xl font-semibold mt-8 mb-4">8. Termination</h2>
          <p className="mb-4">
            We may terminate or suspend your account immediately, without prior
            notice or liability, for any reason whatsoever, including without
            limitation if you breach the Terms.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">
            9. Limitation of Liability
          </h2>
          <p className="mb-4">
            In no event shall Stickeyboard or its suppliers be liable for any
            damages arising out of the use or inability to use the Service.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">
            10. Changes to Terms
          </h2>
          <p className="mb-4">
            We reserve the right to modify or replace these Terms at any time.
            We will provide notice of any material changes by posting the new
            Terms on this page.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">11. Contact Us</h2>
          <p className="mb-4">
            If you have any questions about these Terms, please contact us at
            legal@stickeyboard.app
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}






