import type { Metadata } from "next"
import Image from "next/image"
import { AppPromo } from "@/components/app-promo"

export const metadata: Metadata = {
  title: "About Tuza Maza Cafe",
  description: "Learn about our story, mission, and commitment to delicious, authentic flavors.",
}

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4">
      <header className="mt-2">
        <h1 className="font-serif text-balance text-3xl font-semibold text-primary md:text-4xl">
          About Tuza Maza Cafe
        </h1>
        <p className="mt-2 max-w-2xl text-foreground/70">
          We are a passionate team serving authentic flavors since 2020. From freshly roasted coffee to handcrafted
          bites, our goal is to make your day brighter.
        </p>
      </header>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border">
          <Image src="/cafe-team-smiling.jpg" alt="Our team" fill className="object-cover" />
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border">
          <Image src="/cozy-cafe-interior-seating.jpg" alt="Cafe interior" fill className="object-cover" />
        </div>
      </section>

      <section className="rounded-xl border border-border bg-card p-6 md:p-8">
        <h2 className="font-serif text-2xl font-semibold text-primary">Our Mission</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-foreground/80">
          <li>Serve high-quality coffee and fresh, tasty food.</li>
          <li>Create a warm and welcoming space for our community.</li>
          <li>Offer convenient ordering through our mobile app.</li>
          <li>Provide great value with app rewards and exclusive deals.</li>
        </ul>
      </section>

      <section>
        <p className="text-foreground/80">
          Enhance your experience with our mobile app for quick orders and deliveries.
        </p>
        <AppPromo />
      </section>
    </div>
  )
}
