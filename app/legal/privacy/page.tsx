import type { Metadata } from "next"
import { Badge } from "@/components/ui/badge"

export const metadata: Metadata = {
  title: "Privacy Policy | Tuza Maza Cafe",
  description: "Privacy Policy describing how we collect, use, share, and protect your data.",
}

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      {/* Header */}
      <div className="mb-12 text-center border-b border-border pb-8">
        <h1 className="font-serif text-4xl font-bold text-primary md:text-5xl">Privacy Policy</h1>
        <p className="mt-3 text-xl text-muted-foreground">Tuza Maza Cafe & Cakes</p>
        <Badge variant="outline" className="mt-4 border-primary text-primary">Last Updated: December 2024</Badge>
      </div>

      {/* Content */}
      <div className="prose prose-lg max-w-none">
        {/* About Us */}
        <section className="mb-10">
          <h2 className="mb-4 text-2xl font-semibold text-primary">About Us</h2>
          <p className="text-foreground/90 leading-relaxed">
            At Tuza Maza Cafe & Cakes (“we,” “our,” “us”), we respect your privacy and value the trust you place in us. Through our mobile application and website, we provide customers with food, cakes, and beverages for dine-in, takeaway, and delivery.
          </p>
          <p className="mt-4 text-foreground/90 leading-relaxed">
            This Privacy Policy describes what information we collect, how we use it, and how we protect it.
          </p>
        </section>

        {/* 1. Information We Collect */}
        <section className="mb-10">
          <h2 className="mb-4 flex items-center gap-3 text-2xl font-semibold text-primary">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">1</span>
            Information We Collect
          </h2>
          <div className="ml-11">
            <p className="mb-4 text-foreground/90 leading-relaxed">To process your orders and improve our service, we may collect the following:</p>
            <ul className="space-y-2 text-foreground/90">
              <li className="flex items-start gap-3"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-secondary flex-shrink-0"></span><span><span className="font-medium">Personal Information:</span> Name, phone number, email address, delivery address, and payment details.</span></li>
              <li className="flex items-start gap-3"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-secondary flex-shrink-0"></span><span><span className="font-medium">Order Details:</span> Items ordered, order value, delivery method, and preferred time.</span></li>
              <li className="flex items-start gap-3"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-secondary flex-shrink-0"></span><span><span className="font-medium">Device and Usage Information:</span> App usage data, device identifiers, and location (to provide accurate delivery).</span></li>
              <li className="flex items-start gap-3"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-secondary flex-shrink-0"></span><span><span className="font-medium">Feedback and Support Messages:</span> Comments, ratings, or inquiries submitted through the app or website.</span></li>
            </ul>
          </div>
        </section>

        {/* 2. Purpose of Collecting Information */}
        <section className="mb-10">
          <h2 className="mb-4 flex items-center gap-3 text-2xl font-semibold text-primary">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-sm font-bold text-secondary-foreground">2</span>
            Purpose of Collecting Information
          </h2>
          <div className="ml-11">
            <ol className="list-decimal pl-5 text-foreground/90 leading-relaxed space-y-1">
              <li>Confirm, prepare, and deliver your food and cake orders.</li>
              <li>Provide personalized offers, discounts, or updates (only with your consent).</li>
              <li>Ensure secure online payments and prevent fraudulent transactions.</li>
              <li>Improve our menu, services, and overall customer experience.</li>
              <li>Comply with applicable laws and regulatory requirements.</li>
            </ol>
          </div>
        </section>

        {/* 3. Use and Sharing of Information */}
        <section className="mb-10">
          <h2 className="mb-4 flex items-center gap-3 text-2xl font-semibold text-primary">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">3</span>
            Use and Sharing of Information
          </h2>
          <div className="ml-11 text-foreground/90 leading-relaxed space-y-4">
            <p>Your information is used only for fulfilling orders and enhancing services. We do not sell or rent personal information to any third party.</p>
            <p>We may share necessary details with:</p>
            <ul className="space-y-2">
              <li className="flex items-start gap-3"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-secondary flex-shrink-0"></span><span>Delivery partners to complete your order.</span></li>
              <li className="flex items-start gap-3"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-secondary flex-shrink-0"></span><span>Payment gateways to process transactions securely.</span></li>
              <li className="flex items-start gap-3"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-secondary flex-shrink-0"></span><span>Service providers who help maintain our app or website (under confidentiality agreements).</span></li>
            </ul>
            <p>All third-party partners follow strict data-protection practices.</p>
          </div>
        </section>

        {/* 4. Data Protection */}
        <section className="mb-10">
          <h2 className="mb-4 flex items-center gap-3 text-2xl font-semibold text-primary">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-sm font-bold text-secondary-foreground">4</span>
            Data Protection
          </h2>
          <div className="ml-11">
            <ul className="space-y-2 text-foreground/90">
              <li className="flex items-start gap-3"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-secondary flex-shrink-0"></span><span>Secure Socket Layer (SSL) encryption for data transmission.</span></li>
              <li className="flex items-start gap-3"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-secondary flex-shrink-0"></span><span>Limited access to personal data by authorized personnel only.</span></li>
              <li className="flex items-start gap-3"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-secondary flex-shrink-0"></span><span>Regular monitoring to prevent unauthorized access, misuse, or loss.</span></li>
            </ul>
          </div>
        </section>

        {/* 5. Your Rights */}
        <section className="mb-10">
          <h2 className="mb-4 flex items-center gap-3 text-2xl font-semibold text-primary">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">5</span>
            Your Rights
          </h2>
          <div className="ml-11 text-foreground/90 leading-relaxed space-y-4">
            <p>You have the right to:</p>
            <ul className="space-y-2">
              <li className="flex items-start gap-3"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-secondary flex-shrink-0"></span><span>View or update your stored information.</span></li>
              <li className="flex items-start gap-3"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-secondary flex-shrink-0"></span><span>Withdraw marketing or notification permissions at any time.</span></li>
              <li className="flex items-start gap-3"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-secondary flex-shrink-0"></span><span>Request deletion of your account or data (subject to legal or financial obligations).</span></li>
            </ul>
            <p>To exercise any of these rights, contact us at <a className="text-secondary hover:underline font-medium" href="mailto:tuzamazacafeandcakes@gmail.com">tuzamazacafeandcakes@gmail.com</a> or call <a className="text-secondary hover:underline font-medium" href="tel:+919011326278">+91 9011326278</a>.</p>
          </div>
        </section>

        {/* 6. Changes to This Policy */}
        <section className="mb-10">
          <h2 className="mb-4 flex items-center gap-3 text-2xl font-semibold text-primary">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-sm font-bold text-secondary-foreground">6</span>
            Changes to This Policy
          </h2>
          <div className="ml-11">
            <p className="text-foreground/90 leading-relaxed">
              We may revise this Privacy Policy periodically. Updated versions will be available in the app and on our website. Continued use of our services after updates means you accept the revised terms.
            </p>
          </div>
        </section>

        {/* 7. Contact Us */}
        <section className="mb-12 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-lg p-8">
          <h2 className="mb-6 flex items-center gap-3 text-2xl font-semibold text-primary">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">7</span>
            Contact Us
          </h2>
          <div className="ml-11 space-y-4">
            <div>
              <p className="mb-1 text-sm text-muted-foreground">Email</p>
              <a href="mailto:tuzamazacafeandcakes@gmail.com" className="text-lg font-medium text-secondary hover:underline">tuzamazacafeandcakes@gmail.com</a>
            </div>
            <div>
              <p className="mb-1 text-sm text-muted-foreground">Phone</p>
              <a href="tel:+919011326278" className="text-lg font-medium text-secondary hover:underline">+91 9011326278</a>
            </div>
            <div>
              <p className="mb-1 text-sm text-muted-foreground">Address</p>
              <p className="text-foreground/90">Tuza Maza Cafe & Cakes, Takali Haji, Taluka Shirur, District Pune, Maharashtra</p>
            </div>
            <div>
              <p className="mb-1 text-sm text-muted-foreground">Business Hours</p>
              <p className="text-foreground/90">10 AM – 10 PM (Mon – Sun)</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
