import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Smartphone, Star, Truck, Clock } from "lucide-react"

export function AppPromo() {
  return (
    <section id="app" className="mx-auto mt-12 max-w-6xl rounded-xl border border-border bg-card p-6 md:p-10">
      <div className="grid items-center gap-8 md:grid-cols-2">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-secondary/20 px-3 py-1 text-xs font-medium text-secondary">
            <Smartphone className="h-3.5 w-3.5" /> Order Food Easily with Our App
          </div>
          <h2 className="font-serif text-pretty text-3xl font-semibold text-primary md:text-4xl">
            Order ahead, track deliveries, enjoy exclusive deals
          </h2>
          <ul className="mt-4 grid gap-2 text-foreground/80">
            <li className="inline-flex items-center gap-2">
              <Clock className="h-4 w-4 text-secondary" />
              Quick pickup and delivery
            </li>
            <li className="inline-flex items-center gap-2">
              <Truck className="h-4 w-4 text-secondary" />
              Real-time order tracking
            </li>
            <li className="inline-flex items-center gap-2">
              <Star className="h-4 w-4 text-secondary" />
              App-only rewards and offers
            </li>
          </ul>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="#"
              aria-label="Download on the App Store"
              aria-disabled="true"
              className="relative inline-block pointer-events-none select-none"
            >
              <Image src="/app-store-badge.png" alt="App Store" width={160} height={48} />
              <span className="pointer-events-none absolute top-1 right-1 rounded-full bg-primary px-2 py-0.5 text-[10px] font-semibold text-secondary shadow-sm">
                Coming soon
              </span>
            </a>
            <a
              href="#"
              aria-label="Get it on Google Play"
              aria-disabled="true"
              className="relative inline-block pointer-events-none select-none"
            >
              <Image src="/google-play-badge.png" alt="Google Play" width={180} height={48} />
              <span className="pointer-events-none absolute top-1 right-1 rounded-full bg-primary px-2 py-0.5 text-[10px] font-semibold text-secondary shadow-sm">
                Coming soon
              </span>
            </a>
            <div className="ml-1 flex items-center gap-2">
              <Button
                disabled
                className="bg-secondary text-secondary-foreground opacity-60 cursor-not-allowed hover:opacity-60"
              >
                Download Now
              </Button>
              <Badge variant="outline" className="border-secondary text-secondary">
                Coming soon
              </Badge>
            </div>
          </div>
        </div>

        <div className="relative aspect-[9/16] w-full max-w-xs justify-self-center overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
          <Image src="/mobile-app-food-ordering-mockup.jpg" alt="Mobile app mockup" fill className="object-cover" />
        </div>
      </div>
    </section>
  )
}
