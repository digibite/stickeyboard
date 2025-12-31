import { Header } from "@/components/landing/header";
import { Footer } from "@/components/landing/footer";

export const metadata = {
  title: "About - Stickeyboard",
  description: "Learn more about Stickeyboard and our mission",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="container py-16 max-w-4xl">
        <h1 className="text-4xl font-bold mb-8">About Stickeyboard</h1>

        <div className="prose prose-slate max-w-none">
          <p className="text-lg mb-6">
            Stickeyboard is a modern, beautiful sticky notes application built
            for individuals and teams who want to organize their thoughts and
            boost productivity.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">Our Mission</h2>
          <p className="mb-4">
            We believe that organizing ideas should be simple, beautiful, and
            enjoyable. Our mission is to create the best sticky notes experience
            that helps people capture ideas, collaborate with teams, and stay
            organized without getting in the way.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">
            What Makes Us Different
          </h2>
          <ul className="list-disc ml-6 mb-4">
            <li>
              <strong>Beautiful Design:</strong> Clean, modern interface that's
              a joy to use
            </li>
            <li>
              <strong>Lightning Fast:</strong> Instant autosave and real-time
              sync across devices
            </li>
            <li>
              <strong>Privacy First:</strong> Your data is encrypted and secure
            </li>
            <li>
              <strong>Mobile Ready:</strong> Access your boards from anywhere
            </li>
            <li>
              <strong>AI-Powered:</strong> Smart search and summaries to help
              you find what you need
            </li>
          </ul>

          <h2 className="text-2xl font-semibold mt-8 mb-4">
            Built With Modern Technology
          </h2>
          <p className="mb-4">
            Stickeyboard is built using cutting-edge web technologies including
            Next.js, React, and TypeScript. We use best-in-class services for
            authentication (Clerk), payments (Stripe), and email (Resend).
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">Contact Us</h2>
          <p className="mb-4">
            Have questions or feedback? We'd love to hear from you!
          </p>
          <p className="mb-4">
            Email:{" "}
            <a
              href="mailto:hello@stickeyboard.app"
              className="text-primary hover:underline"
            >
              hello@stickeyboard.app
            </a>
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}






