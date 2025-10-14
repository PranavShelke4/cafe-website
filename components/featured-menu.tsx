import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const items = [
  {
    title: "Signature Cappuccino",
    desc: "Rich, velvety foam with premium espresso.",
    img: "/cappuccino-coffee-cup.png",
  },
  {
    title: "Fresh Croissant",
    desc: "Buttery, flaky pastry baked daily.",
    img: "/buttery-croissant-pastry.jpg",
  },
  {
    title: "Avocado Toast",
    desc: "Sourdough, ripe avocado, and chili flakes.",
    img: "/avocado-toast-cafe-plate.jpg",
  },
  {
    title: "Iced Latte",
    desc: "Smooth espresso over ice with milk.",
    img: "/iced-latte-in-glass.jpg",
  },
]

export function FeaturedMenu() {
  return (
    <section className="mx-auto mt-16 max-w-6xl px-4">
      <h2 className="font-serif text-balance text-3xl font-semibold text-primary md:text-4xl">Featured Menu</h2>
      <p className="mt-2 text-foreground/70">Explore our favorites, crafted fresh every day.</p>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <Card key={item.title} className="overflow-hidden border-border transition-shadow hover:shadow-md">
            <CardHeader className="p-0">
              <div className="relative h-40 w-full">
                <Image src={item.img || "/placeholder.svg"} alt={item.title} fill className="object-cover" />
              </div>
            </CardHeader>
            <CardContent className="p-4">
              <CardTitle className="text-lg">{item.title}</CardTitle>
              <p className="mt-1 text-sm text-foreground/70">{item.desc}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
