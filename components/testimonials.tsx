import { Card, CardContent } from "@/components/ui/card"
import { Quote } from "lucide-react"

const quotes = [
  {
    name: "Aarav",
    text: "Amazing coffee and super-fast app ordering. Love the cozy vibe!",
  },
  {
    name: "Mira",
    text: "The croissants are to die for. The app deals are great too!",
  },
  {
    name: "Rohan",
    text: "Friendly staff, fresh brews, and smooth delivery experience.",
  },
  {
    name: "Isha",
    text: "My go-to spot. Ordering ahead saves so much time.",
  },
]

export function Testimonials() {
  return (
    <section className="mx-auto mt-16 max-w-6xl px-4">
      <h2 className="font-serif text-balance text-3xl font-semibold text-primary md:text-4xl">What Our Guests Say</h2>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {quotes.map((q) => (
          <Card key={q.name} className="border-border">
            <CardContent className="p-4">
              <Quote className="mb-2 h-5 w-5 text-secondary" />
              <p className="text-sm text-foreground/80">&ldquo;{q.text}&rdquo;</p>
              <div className="mt-3 text-sm font-medium text-foreground">{q.name}</div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
