import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Terms and Conditions | Tuza Maza Cafe",
  description: "Terms and Conditions for using Tuza Maza Cafe website and app.",
}

export default function TermsPage() {
  return (
    <div className="prose mx-auto max-w-3xl px-4 py-6 prose-headings:text-primary prose-a:text-secondary">
      <h1>Terms and Conditions</h1>
      <h2>Introduction</h2>
      <p>
        Welcome to Tuza Maza Cafe. These Terms and Conditions govern your use of our website and mobile application. By
        accessing or using our services, you agree to be bound by these Terms.
      </p>
      <h2>Use of Site</h2>
      <p>
        You agree to use the site and app for lawful purposes only and in a way that does not infringe upon the rights
        of others or restrict their use and enjoyment of the site.
      </p>
      <h2>Accounts</h2>
      <p>
        If you create an account, you are responsible for maintaining the confidentiality of your login information and
        for all activities under your account.
      </p>
      <h2>Links</h2>
      <p>
        Our site may link to third-party websites. See our <Link href="/legal/privacy">Privacy Policy</Link> for more
        information.
      </p>
      <h2>Changes</h2>
      <p>We may update these Terms from time to time. Continued use constitutes acceptance of the updated Terms.</p>
      <h2>Contact</h2>
      <p>
        Questions? Email us at <a href="mailto:hello@tuzamazacafe.com">hello@tuzamazacafe.com</a>.
      </p>
    </div>
  )
}
