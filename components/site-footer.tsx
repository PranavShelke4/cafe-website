import Link from "next/link"
import { Instagram, Facebook, Twitter } from "lucide-react"

export function SiteFooter() {
  const link = "hover:text-secondary transition-colors"
  return (
    <footer className="mt-16 border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-10 md:grid-cols-3">
        <div className="space-y-2">
          <div className="font-serif text-lg font-semibold">Tuza Maza Cafe</div>
          <p className="text-sm/6 text-primary-foreground/80">
            Fresh brews, delicious bites, and seamless ordering via our app.
          </p>
          <div className="mt-4 flex items-center gap-4">
            {/* Icons as gold accents for contrast on maroon footer */}
            <a aria-label="Instagram" href="#" className="text-secondary hover:opacity-80">
              <Instagram className="h-5 w-5" />
            </a>
            <a aria-label="Facebook" href="#" className="text-secondary hover:opacity-80">
              <Facebook className="h-5 w-5" />
            </a>
            <a aria-label="Twitter" href="#" className="text-secondary hover:opacity-80">
              <Twitter className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div>
          <div className="font-medium text-secondary">Pages</div>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link className={link} href="/">
                Home
              </Link>
            </li>
            <li>
              <Link className={link} href="/about">
                About Us
              </Link>
            </li>
            <li>
              <Link className={link} href="/contact">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <div className="font-medium text-secondary">Legal</div>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link className={link} href="/legal/terms">
                Terms and Conditions
              </Link>
            </li>
            <li>
              <Link className={link} href="/legal/privacy">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link className={link} href="/legal/shipping">
                Shipping Policy
              </Link>
            </li>
            <li>
              <Link className={link} href="/legal/cancellation-refunds">
                Cancellation and Refunds
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/20 py-4 text-center text-xs text-primary-foreground/80">
        © {new Date().getFullYear()} Tuza Maza Cafe. All rights reserved.
      </div>
    </footer>
  )
}
