import { Header } from "@/components/landing/header";
import { Footer } from "@/components/landing/footer";

export const metadata = {
  title: "Privacy Policy - Stickeyboard",
  description: "Privacy Policy for Stickeyboard sticky notes application",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="container py-16 max-w-4xl">
        <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>
        <p className="text-muted-foreground mb-8">
          Last updated: October 14, 2025
        </p>

        <div className="prose prose-slate max-w-none">
          <h2 className="text-2xl font-semibold mt-8 mb-4">1. Introduction</h2>
          <p className="mb-4">
            Stickeyboard ("we," "our," or "us") is committed to protecting your
            privacy. This Privacy Policy explains how we collect, use, disclose,
            and safeguard your information when you use our Service.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">
            2. Information We Collect
          </h2>
          <p className="mb-4">
            We collect information that you provide directly to us, including:
          </p>
          <ul className="list-disc ml-6 mb-4">
            <li>
              <strong>Account Information:</strong> Email address, name,
              password
            </li>
            <li>
              <strong>Profile Information:</strong> Optional profile photo and
              display name
            </li>
            <li>
              <strong>Content:</strong> Sticky notes, boards, and related
              content you create
            </li>
            <li>
              <strong>Payment Information:</strong> Processed securely through
              Stripe (we don't store card details)
            </li>
            <li>
              <strong>Usage Data:</strong> Information about how you use the
              Service
            </li>
          </ul>

          <h2 className="text-2xl font-semibold mt-8 mb-4">
            3. How We Use Your Information
          </h2>
          <p className="mb-4">We use the information we collect to:</p>
          <ul className="list-disc ml-6 mb-4">
            <li>Provide, maintain, and improve our Service</li>
            <li>Process transactions and send related information</li>
            <li>Send you technical notices and support messages</li>
            <li>Respond to your comments and questions</li>
            <li>Send marketing communications (with your consent)</li>
            <li>Monitor and analyze trends and usage</li>
            <li>Detect and prevent fraud and abuse</li>
          </ul>

          <h2 className="text-2xl font-semibold mt-8 mb-4">
            4. Information Sharing
          </h2>
          <p className="mb-4">
            We do not sell your personal information. We may share your
            information in the following circumstances:
          </p>
          <ul className="list-disc ml-6 mb-4">
            <li>
              <strong>With your consent:</strong> When you choose to share
              boards with others
            </li>
            <li>
              <strong>Service providers:</strong> Third parties that help us
              operate the Service (Clerk, Stripe, Resend, Neon)
            </li>
            <li>
              <strong>Legal requirements:</strong> When required by law or to
              protect our rights
            </li>
            <li>
              <strong>Business transfers:</strong> In connection with a merger,
              sale, or acquisition
            </li>
          </ul>

          <h2 className="text-2xl font-semibold mt-8 mb-4">5. Data Security</h2>
          <p className="mb-4">
            We implement appropriate technical and organizational measures to
            protect your personal information. However, no method of
            transmission over the Internet is 100% secure.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">
            6. Data Retention
          </h2>
          <p className="mb-4">
            We retain your information for as long as your account is active or
            as needed to provide you services. You can request deletion of your
            account and data at any time.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">
            7. Your Rights (GDPR)
          </h2>
          <p className="mb-4">
            If you are located in the European Economic Area (EEA), you have
            certain rights:
          </p>
          <ul className="list-disc ml-6 mb-4">
            <li>
              <strong>Access:</strong> Request a copy of your personal data
            </li>
            <li>
              <strong>Rectification:</strong> Correct inaccurate data
            </li>
            <li>
              <strong>Erasure:</strong> Request deletion of your data
            </li>
            <li>
              <strong>Portability:</strong> Receive your data in a
              machine-readable format
            </li>
            <li>
              <strong>Objection:</strong> Object to processing of your data
            </li>
            <li>
              <strong>Restriction:</strong> Request restriction of processing
            </li>
          </ul>

          <h2 className="text-2xl font-semibold mt-8 mb-4">8. Cookies</h2>
          <p className="mb-4">
            We use cookies and similar tracking technologies to track activity
            on our Service and hold certain information. You can instruct your
            browser to refuse all cookies or to indicate when a cookie is being
            sent.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">
            9. Children's Privacy
          </h2>
          <p className="mb-4">
            Our Service is not intended for children under 13. We do not
            knowingly collect personal information from children under 13.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">
            10. International Data Transfers
          </h2>
          <p className="mb-4">
            Your information may be transferred to and maintained on servers
            located outside of your state, province, country, or other
            governmental jurisdiction where data protection laws may differ.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">
            11. Changes to Privacy Policy
          </h2>
          <p className="mb-4">
            We may update our Privacy Policy from time to time. We will notify
            you of any changes by posting the new Privacy Policy on this page
            and updating the "Last updated" date.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">12. Contact Us</h2>
          <p className="mb-4">
            If you have any questions about this Privacy Policy, please contact
            us at:
          </p>
          <ul className="list-none mb-4">
            <li>Email: privacy@stickeyboard.app</li>
            <li>Or through our website contact form</li>
          </ul>
        </div>
      </main>
      <Footer />
    </div>
  );
}






