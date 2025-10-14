import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Privacy Policy | Tuza Maza Cafe",
  description: "Privacy Policy describing how we collect, use, and protect data.",
}

export default function PrivacyPage() {
  return (
    <div className="prose mx-auto max-w-3xl px-4 py-6 prose-headings:text-primary prose-a:text-secondary">
      <h1>Privacy Policy</h1>
      <h2>Information We Collect</h2>
      <p>
        We may collect personal information such as your name, email address, phone number, and order details when you
        use our website or app.
      </p>
      <h2>How We Use Information</h2>
      <p>
        We use your information to process orders, improve our services, communicate with you, and comply with legal
        obligations.
      </p>
      <h2>Data Sharing</h2>
      <p>
        We do not sell your personal data. We may share data with service providers to fulfill orders and operate our
        services.
      </p>
      <h2>Your Choices</h2>
      <p>You can update your information or request deletion by contacting us at hello@tuzamazacafe.com.</p>
      <h2>Security</h2>
      <p>
        We implement reasonable safeguards to protect your information. However, no method of transmission is 100%
        secure.
      </p>
      <h2>Updates</h2>
      <p>This policy may be updated periodically. Your continued use constitutes acceptance of changes.</p>
    </div>
  )
}
