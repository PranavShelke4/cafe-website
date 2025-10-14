import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Shipping Policy | Tuza Maza Cafe",
  description: "Shipping and delivery details for orders placed via our app.",
}

export default function ShippingPage() {
  return (
    <div className="prose mx-auto max-w-3xl px-4 py-6 prose-headings:text-primary prose-a:text-secondary">
      <h1>Shipping Policy</h1>
      <h2>Methods</h2>
      <p>We offer pickup and delivery through our app. Delivery is handled by our partners in eligible areas.</p>
      <h2>Times</h2>
      <p>Typical delivery times range from 30–60 minutes depending on order volume and distance.</p>
      <h2>Fees</h2>
      <p>
        Delivery fees are calculated based on distance and may vary by time of day. Any applicable fees are shown at
        checkout.
      </p>
      <h2>Tracking</h2>
      <p>You can track your order status in real time within our app.</p>
    </div>
  )
}
