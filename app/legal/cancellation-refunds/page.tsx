import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Cancellation and Refunds | Tuza Maza Cafe",
  description: "Policy for order cancellations and refunds placed via our app or site.",
}

export default function CancellationRefundsPage() {
  return (
    <div className="prose mx-auto max-w-3xl px-4 py-6 prose-headings:text-primary prose-a:text-secondary">
      <h1>Cancellation and Refunds</h1>
      <h2>Cancellations</h2>
      <p>
        Orders may be cancelled within a short window after placement. If preparation has already started, cancellation
        may not be possible.
      </p>
      <h2>Refunds</h2>
      <p>
        Refunds are processed to the original payment method for eligible cancellations or issues with your order.
        Please contact support with details.
      </p>
      <h2>Contact</h2>
      <p>For assistance, email hello@tuzamazacafe.com. Include your order ID and details of the issue.</p>
    </div>
  )
}
