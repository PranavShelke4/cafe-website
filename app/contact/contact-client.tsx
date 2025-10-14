"use client"

import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { AppPromo } from "@/components/app-promo"

export default function ContactPageClient() {
  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4">
      <header className="mt-2">
        <h1 className="font-serif text-balance text-3xl font-semibold text-primary md:text-4xl">Contact Us</h1>
        <p className="mt-2 max-w-2xl text-foreground/70">
          We’d love to hear from you. Fill out the form and we’ll get back to you soon.
        </p>
      </header>

      <section className="grid gap-8 md:grid-cols-2">
        <form
          className="rounded-xl border border-border bg-card p-6"
          onSubmit={(e) => {
            e.preventDefault()
            alert("Thanks! We have received your message.")
          }}
        >
          <div className="space-y-4">
            <div>
              <label className="mb-1 block text-sm font-medium text-foreground">Name</label>
              <Input placeholder="Your name" required />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-foreground">Email</label>
              <Input type="email" placeholder="you@example.com" required />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-foreground">Message</label>
              <Textarea placeholder="How can we help?" rows={5} required />
            </div>
            <Button type="submit" className="bg-secondary text-secondary-foreground hover:opacity-90">
              Submit
            </Button>
          </div>
        </form>

        <div className="space-y-4">
          <div className="rounded-xl border border-border bg-card p-6">
            <h2 className="font-serif text-xl font-semibold text-primary">Contact Info</h2>
            <p className="mt-2 text-foreground/80">123 Cafe Street, City</p>
            <p className="text-foreground/80">Phone: +1 (555) 123-4567</p>
            <p className="text-foreground/80">Email: hello@tuzamazacafe.com</p>
          </div>

          <div className="overflow-hidden rounded-xl border border-border">
            <iframe
              title="Map"
              className="h-64 w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://maps.google.com/maps?q=123%20Cafe%20Street&t=&z=13&ie=UTF8&iwloc=&output=embed"
            />
          </div>
        </div>
      </section>

      <section>
        <p className="text-foreground/80">For orders, download our app!</p>
        <AppPromo />
      </section>
    </div>
  )
}
