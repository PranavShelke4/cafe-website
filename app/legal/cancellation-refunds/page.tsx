import type { Metadata } from "next"
import { Badge } from "@/components/ui/badge"

export const metadata: Metadata = {
  title: "Cancellation & Refund Policy | Tuza Maza Cafe & Cakes",
  description: "Clear rules for cancellations, refunds, replacements, and support contact details.",
}

export default function CancellationRefundsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      {/* Header */}
      <div className="mb-12 text-center border-b border-border pb-8">
        <h1 className="font-serif text-4xl font-bold text-primary md:text-5xl">Cancellation & Refund Policy</h1>
        <p className="mt-3 text-xl text-muted-foreground">Tuza Maza Cafe & Cakes</p>
        <Badge variant="outline" className="mt-4 border-primary text-primary">Last Updated: December 2024</Badge>
      </div>

      {/* Content */}
      <div className="prose prose-lg max-w-none">
        {/* 1. Order Cancellation */}
        <section className="mb-10">
          <h2 className="mb-4 text-2xl font-semibold text-primary">1. Order Cancellation</h2>
          <p className="text-foreground/90 leading-relaxed">
            We understand that plans can change. However, because we prepare fresh items, cancellation rules are as follows:
          </p>
          <ul className="mt-4 space-y-2 text-foreground/90">
            <li className="flex items-start gap-3"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-secondary flex-shrink-0"></span><span>Orders can be cancelled within 5 minutes of placing them by calling our support number.</span></li>
            <li className="flex items-start gap-3"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-secondary flex-shrink-0"></span><span>Once food preparation or cake baking has started, the order cannot be cancelled.</span></li>
            <li className="flex items-start gap-3"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-secondary flex-shrink-0"></span><span>For customized cake orders, cancellations are not allowed after confirmation, as they are made to order.</span></li>
          </ul>
        </section>

        {/* 2. Refund Eligibility */}
        <section className="mb-10">
          <h2 className="mb-4 text-2xl font-semibold text-primary">2. Refund Eligibility</h2>
          <p className="text-foreground/90 leading-relaxed">Refunds are provided in the following situations:</p>
          <ul className="mt-4 space-y-2 text-foreground/90">
            <li className="flex items-start gap-3"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-secondary flex-shrink-0"></span><span>If your order was cancelled successfully within the allowed time.</span></li>
            <li className="flex items-start gap-3"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-secondary flex-shrink-0"></span><span>If payment was deducted but the order failed or did not confirm.</span></li>
            <li className="flex items-start gap-3"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-secondary flex-shrink-0"></span><span>If you received the wrong or damaged order (subject to verification).</span></li>
          </ul>
        </section>

        {/* 3. Refund Method and Timeline */}
        <section className="mb-10">
          <h2 className="mb-4 text-2xl font-semibold text-primary">3. Refund Method and Timeline</h2>
          <ul className="space-y-2 text-foreground/90">
            <li className="flex items-start gap-3"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-secondary flex-shrink-0"></span><span>Refunds will be processed to the original payment method (UPI, card, or wallet).</span></li>
            <li className="flex items-start gap-3"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-secondary flex-shrink-0"></span><span>Processing time: 5–7 business days, depending on your payment provider.</span></li>
            <li className="flex items-start gap-3"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-secondary flex-shrink-0"></span><span>For cash-on-delivery orders, refunds (if applicable) will be provided as store credit or discount voucher.</span></li>
          </ul>
        </section>

        {/* 4. No Refund Situations */}
        <section className="mb-10">
          <h2 className="mb-4 text-2xl font-semibold text-primary">4. No Refund Situations</h2>
          <p className="text-foreground/90 leading-relaxed">Refunds will not be applicable if:</p>
          <ul className="mt-4 space-y-2 text-foreground/90">
            <li className="flex items-start gap-3"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-secondary flex-shrink-0"></span><span>The customer provided an incorrect address or phone number.</span></li>
            <li className="flex items-start gap-3"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-secondary flex-shrink-0"></span><span>The order was not accepted upon delivery without valid reason.</span></li>
            <li className="flex items-start gap-3"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-secondary flex-shrink-0"></span><span>The customer is unavailable to receive the delivery.</span></li>
          </ul>
        </section>

        {/* 5. Replacement */}
        <section className="mb-10">
          <h2 className="mb-4 text-2xl font-semibold text-primary">5. Replacement</h2>
          <p className="text-foreground/90 leading-relaxed">
            In case of a wrong or damaged item, please contact us within 30 minutes of receiving your order. We’ll verify and either replace the item or issue a suitable refund.
          </p>
        </section>

        {/* 6. Contact for Refunds and Cancellations */}
        <section className="mb-12 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-lg p-8">
          <h2 className="mb-6 text-2xl font-semibold text-primary">6. Contact for Refunds and Cancellations</h2>
          <div className="space-y-4">
            <div>
              <p className="mb-1 text-sm text-muted-foreground">Phone</p>
              <a href="tel:+919011326278" className="text-lg font-medium text-secondary hover:underline">+91 9011326278</a>
            </div>
            <div>
              <p className="mb-1 text-sm text-muted-foreground">Email</p>
              <a href="mailto:tuzamazacafeandcakes@gmail.com" className="text-lg font-medium text-secondary hover:underline">tuzamazacafeandcakes@gmail.com</a>
            </div>
            <div>
              <p className="mb-1 text-sm text-muted-foreground">Address</p>
              <p className="text-foreground/90">Tuza Maza Cafe & Cakes, Takali Haji, Taluka Shirur, District Pune, Maharashtra</p>
            </div>
          </div>
        </section>

        {/* Optional: Additional Information */}
        <section className="mb-4">
          <p className="text-sm text-muted-foreground">
            Note: For investigation, we may request order ID, payment reference, and clear photos of delivered items/packaging.
          </p>
        </section>
      </div>
    </div>
  )
}
