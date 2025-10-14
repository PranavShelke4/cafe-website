import Image from "next/image"
import { Button } from "@/components/ui/button"
import { AppPromo } from "@/components/app-promo"
import { FeaturedMenu } from "@/components/featured-menu"
import { Testimonials } from "@/components/testimonials"
import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Tuza Maza Cafe | Home",
  description: "Welcome to Tuza Maza Cafe. Fresh brews, delicious bites, and seamless ordering via our mobile app.",
}

export default function HomePage() {
  return (
    <div className="space-y-12">
      {/* Hero */}
      <section className="relative">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-xl border border-border">
          <div className="relative h-[52vh] w-full min-h-[360px]">
            <Image src="/cozy-cafe-interior-with-coffee-and-food.jpg" alt="Cozy cafe interior" fill className="object-cover" priority />
            <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-background/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 md:p-10">
              <h1 className="font-serif text-pretty text-4xl font-semibold text-primary drop-shadow-sm md:text-5xl">
                Welcome to Tuza Maza Cafe
              </h1>
              <p className="mt-2 max-w-2xl text-lg font-medium text-secondary">
                Fresh brews, delicious bites, and seamless ordering via our app
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <Button asChild className="bg-secondary text-secondary-foreground hover:opacity-90">
                  <a href="#app">Download Now</a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
                >
                  <Link href="/about">Learn More</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <AppPromo />
      <FeaturedMenu />
      <Testimonials />

      {/* Visit or App CTA */}
      <section className="mx-auto mb-8 mt-8 max-w-6xl rounded-xl border border-border bg-card p-6 text-center md:p-10">
        <h3 className="font-serif text-2xl font-semibold text-primary md:text-3xl">Visit Us or Order Ahead</h3>
        <p className="mx-auto mt-2 max-w-2xl text-foreground/70">
          Come by our cafe for a cozy experience or order ahead with our app for quick pickup and delivery.
        </p>
        <div className="mt-4 flex justify-center gap-3">
          <Button asChild className="bg-secondary text-secondary-foreground hover:opacity-90">
            <a href="#app">Get the App</a>
          </Button>
          <Button
            asChild
            variant="outline"
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
          >
            <a href="/contact">Contact Us</a>
          </Button>
        </div>
      </section>
    </div>
  )
}
