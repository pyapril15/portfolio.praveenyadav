import Image from "next/image"
import { Card } from "@/components/ui/card"
import { CONTENT_CONFIG } from "@/config/content.config"
import { NewsletterForm } from "@/features/newsletter/newsletter-form"

export function NewsletterBar() {
  return (
    <div className="mb-12 md:mb-16 relative">
      <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6">
        <div className="w-24 h-24 md:w-36 md:h-36 rounded-full flex items-center justify-center flex-shrink-0 relative">
          <Image
            src={CONTENT_CONFIG.newsletter.icon}
            alt="Newsletter illustration"
            width={180}
            height={180}
            className="object-cover"
          />
        </div>

        <Card priority="strong" className="w-full flex-1 py-5 px-5 md:py-6 md:px-8 flex flex-col md:flex-row items-center gap-4 md:gap-6">
          <div className="flex-1 text-center md:text-left">
            <h3 className="text-xl md:text-2xl font-bold text-black">
              {CONTENT_CONFIG.newsletter.heading}
            </h3>
          </div>

          <div className="w-full md:w-auto">
            <NewsletterForm />
          </div>
        </Card>
      </div>
    </div>
  )
}
