"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { ChevronDown } from "lucide-react"
import { useState } from "react"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  const navLink = "text-foreground/80 hover:text-foreground"
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="group inline-flex items-baseline gap-2">
          <span className="font-serif text-xl font-semibold leading-none text-primary">Tuza Maza Cafe</span>
          {/* <span className="block h-0.5 w-8 translate-y-1 rounded-full bg-secondary transition-transform duration-200 group-hover:w-10" /> */}
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <Link href="/" className={navLink}>
            Home
          </Link>
          <Link href="/about" className={navLink}>
            About Us
          </Link>
          <Link href="/contact" className={navLink}>
            Contact
          </Link>
          {/* <DropdownMenu open={open} onOpenChange={setOpen}>
            <DropdownMenuTrigger
              className={cn(
                "inline-flex items-center gap-1 text-foreground/80 hover:text-foreground focus:outline-none",
              )}
            >
              Legal
              <ChevronDown
                className={cn("h-4 w-4 transition-transform duration-200", {
                  "rotate-180": open,
                })}
              />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-56">
              <Link href="/legal/terms">
                <DropdownMenuItem>Terms and Conditions</DropdownMenuItem>
              </Link>
              <Link href="/legal/privacy">
                <DropdownMenuItem>Privacy Policy</DropdownMenuItem>
              </Link>
              <Link href="/legal/shipping">
                <DropdownMenuItem>Shipping Policy</DropdownMenuItem>
              </Link>
              <Link href="/legal/cancellation-refunds">
                <DropdownMenuItem>Cancellation and Refunds</DropdownMenuItem>
              </Link>
            </DropdownMenuContent>
          </DropdownMenu> */}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            asChild
            className="hidden md:inline-flex bg-secondary text-secondary-foreground opacity-60 cursor-not-allowed pointer-events-none"
          >
            <a href="/#app" aria-label="Download the Tuza Maza Cafe App" aria-disabled="true">
              Download App
            </a>
          </Button>
          {/* <Badge variant="outline" className="hidden md:inline-flex border-secondary text-secondary">
            Coming soon
          </Badge> */}

          <Button
            variant="outline"
            className="md:hidden border-primary text-primary hover:bg-transparent hover:text-primary bg-transparent opacity-60 cursor-not-allowed pointer-events-none"
            asChild
          >
            <a href="/#app" aria-disabled="true">
              Get App
            </a>
          </Button>
          <Badge variant="outline" className="md:hidden border-secondary text-secondary">
            Coming soon
          </Badge>
        </div>
      </div>
    </header>
  )
}
