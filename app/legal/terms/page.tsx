import type { Metadata } from "next"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"

export const metadata: Metadata = {
  title: "Terms and Conditions | Tuza Maza Cafe",
  description: "Terms and Conditions for using Tuza Maza Cafe website and app.",
}

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      {/* Header Section */}
      <div className="mb-12 text-center border-b border-border pb-8">
        <h1 className="font-serif text-4xl font-bold text-primary md:text-5xl">Terms & Conditions</h1>
        <p className="mt-3 text-xl text-muted-foreground">Tuza Maza Café App</p>
        <Badge variant="outline" className="mt-4 border-primary text-primary">
          Last Updated: December 2024
        </Badge>
      </div>

      {/* Terms Content */}
      <div className="prose prose-lg max-w-none">
        {/* Introduction */}
        <section className="mb-10">
          <h2 className="mb-4 flex items-center gap-3 text-2xl font-semibold text-primary">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">1</span>
            Introduction
          </h2>
          <div className="ml-11">
            <p className="text-foreground/90 leading-relaxed">
              Welcome to Tuza Maza Café. Our mobile application allows customers to browse our menu, place orders, make reservations, and access related services. By using the App, you agree to these Terms & Conditions. If you do not agree, please do not use the App.
            </p>
          </div>
        </section>

        {/* Eligibility */}
        <section className="mb-10">
          <h2 className="mb-4 flex items-center gap-3 text-2xl font-semibold text-primary">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-sm font-bold text-secondary-foreground">2</span>
            Eligibility
          </h2>
          <div className="ml-11">
            <p className="text-foreground/90 leading-relaxed">
              You must be at least 18 years old to use the App. If you are under 18, you may only use it with parental or guardian consent.
            </p>
          </div>
        </section>

        {/* Services Provided */}
        <section className="mb-10">
          <h2 className="mb-4 flex items-center gap-3 text-2xl font-semibold text-primary">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">3</span>
            Services Provided
          </h2>
          <div className="ml-11">
            <p className="mb-4 text-foreground/90 leading-relaxed">Through the App, you can:</p>
            <ul className="mb-4 space-y-2 text-foreground/90">
              <li className="flex items-start gap-3">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-secondary flex-shrink-0"></span>
                <span>Browse our menu</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-secondary flex-shrink-0"></span>
                <span>Place orders for delivery or pickup</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-secondary flex-shrink-0"></span>
                <span>Manage loyalty rewards</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-secondary flex-shrink-0"></span>
                <span>Receive promotions and offers</span>
              </li>
            </ul>
            <p className="text-foreground/90 leading-relaxed">
              We may update, modify, or discontinue any feature without prior notice.
            </p>
          </div>
        </section>

        {/* Ordering & Payments */}
        <section className="mb-10">
          <h2 className="mb-4 flex items-center gap-3 text-2xl font-semibold text-primary">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-sm font-bold text-secondary-foreground">4</span>
            Ordering & Payments
          </h2>
          <div className="ml-11">
            <p className="text-foreground/90 leading-relaxed">
              All orders are subject to acceptance and product availability. Payments can be made via UPI, credit/debit cards, or other supported methods. Once confirmed, orders cannot be cancelled unless specified in our <Link href="/legal/cancellation-refunds" className="text-secondary hover:underline font-medium">Cancellation Policy</Link>.
            </p>
          </div>
        </section>

        {/* Delivery & Pickup */}
        <section className="mb-10">
          <h2 className="mb-4 flex items-center gap-3 text-2xl font-semibold text-primary">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">5</span>
            Delivery & Pickup
          </h2>
          <div className="ml-11">
            <p className="text-foreground/90 leading-relaxed">
              Delivery times are estimates only; delays may occur due to factors beyond our control. Pickup orders must be collected within the specified time to ensure product quality.
            </p>
          </div>
        </section>

        {/* Refunds & Cancellations */}
        <section className="mb-10">
          <h2 className="mb-4 flex items-center gap-3 text-2xl font-semibold text-primary">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-sm font-bold text-secondary-foreground">6</span>
            Refunds & Cancellations
          </h2>
          <div className="ml-11">
            <p className="text-foreground/90 leading-relaxed">
              Refunds will be processed according to our <Link href="/legal/cancellation-refunds" className="text-secondary hover:underline font-medium">Refund Policy</Link>. Cancellation charges may apply depending on the order status.
            </p>
          </div>
        </section>

        {/* User Conduct */}
        <section className="mb-10">
          <h2 className="mb-4 flex items-center gap-3 text-2xl font-semibold text-primary">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">7</span>
            User Conduct
          </h2>
          <div className="ml-11">
            <p className="text-foreground/90 leading-relaxed">
              You agree not to misuse the App, provide false or misleading information, or engage in fraudulent transactions.
            </p>
          </div>
        </section>

        {/* Intellectual Property */}
        <section className="mb-10">
          <h2 className="mb-4 flex items-center gap-3 text-2xl font-semibold text-primary">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-sm font-bold text-secondary-foreground">8</span>
            Intellectual Property
          </h2>
          <div className="ml-11">
            <p className="text-foreground/90 leading-relaxed">
              All content, branding, and trademarks in the App belong to Tuza Maza Café or its licensors. You may not reproduce, modify, or use them without permission.
            </p>
          </div>
        </section>

        {/* Limitation of Liability */}
        <section className="mb-10">
          <h2 className="mb-4 flex items-center gap-3 text-2xl font-semibold text-primary">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">9</span>
            Limitation of Liability
          </h2>
          <div className="ml-11">
            <p className="text-foreground/90 leading-relaxed">
              We are not responsible for any indirect, incidental, or consequential damages arising from the use of the App.
            </p>
          </div>
        </section>

        {/* Privacy */}
        <section className="mb-10">
          <h2 className="mb-4 flex items-center gap-3 text-2xl font-semibold text-primary">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-sm font-bold text-secondary-foreground">10</span>
            Privacy
          </h2>
          <div className="ml-11">
            <p className="text-foreground/90 leading-relaxed">
              Your personal data is collected and processed according to our <Link href="/legal/privacy" className="text-secondary hover:underline font-medium">Privacy Policy</Link>.
            </p>
          </div>
        </section>

        {/* Changes to Terms */}
        <section className="mb-10">
          <h2 className="mb-4 flex items-center gap-3 text-2xl font-semibold text-primary">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">11</span>
            Changes to Terms
          </h2>
          <div className="ml-11">
            <p className="text-foreground/90 leading-relaxed">
              We may update these Terms from time to time. Continued use of the App after updates constitutes your acceptance.
            </p>
          </div>
        </section>

        {/* Governing Law */}
        <section className="mb-10">
          <h2 className="mb-4 flex items-center gap-3 text-2xl font-semibold text-primary">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-sm font-bold text-secondary-foreground">12</span>
            Governing Law
          </h2>
          <div className="ml-11">
            <p className="text-foreground/90 leading-relaxed">
              These Terms are governed by the laws of India, with exclusive jurisdiction in Nighoj, Ahilyanagar, Maharashtra – 414306.
            </p>
          </div>
        </section>

        {/* Contact Us */}
        <section className="mb-12 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-lg p-8">
          <h2 className="mb-6 flex items-center gap-3 text-2xl font-semibold text-primary">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">13</span>
            Contact Us
          </h2>
          <div className="ml-11">
            <p className="mb-6 text-foreground/90 leading-relaxed">For questions about these Terms:</p>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary/20">
                  <span className="text-lg">📧</span>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <a href="mailto:tuzamazacafeandcakes@gmail.com" className="text-lg font-medium text-secondary hover:underline">
                  tuzamazacafeandcakes@gmail.com
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary/20">
                  <span className="text-lg">📞</span>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Phone</p>
                  <a href="tel:9011326278" className="text-lg font-medium text-secondary hover:underline">
                    +91 9011326278
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}