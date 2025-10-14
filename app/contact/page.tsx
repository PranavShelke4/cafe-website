import type { Metadata } from "next"
import ContactPageClient from "./contact-client"

export const metadata: Metadata = {
  title: "Contact Tuza Maza Cafe",
  description: "Get in touch with Tuza Maza Cafe. We would love to hear from you.",
}

export default function ContactPage() {
  return <ContactPageClient />
}
