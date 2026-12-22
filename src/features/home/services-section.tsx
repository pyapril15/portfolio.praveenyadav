import Link from "next/link"
import Image from "next/image"
import { Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { CONTENT_CONFIG } from "@/config/content.config"

export function ServicesSection() {
  const { services } = CONTENT_CONFIG

  return (
    <section id="services" className="bg-white py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-4xl md:text-[52px] md:leading-[60px] font-bold mb-4">
              {services.headingPrefix}{" "}
              <span className="bg-[#FF4A60] text-white px-3 py-1 inline-block">
                {services.headingHighlight}
              </span>
            </h2>
            <p className="text-[#393939] text-base md:text-lg font-medium leading-relaxed md:leading-[30px] max-w-2xl mx-auto">
              {services.subtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.items.map((service) => (
              <Card
                key={service.title}
                interactive
                className="min-h-[450px] flex flex-col group"
              >
                <div className="mb-5 overflow-hidden border-b-2 border-black">
                  <Image
                    src={service.image}
                    alt={service.title}
                    width={382}
                    height={328}
                    className="w-full h-auto group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                </div>
                <div className="px-7 pb-7 flex-1 flex flex-col">
                  <h3 className="text-[24px] leading-[34px] font-bold mb-2.5 text-[#0B0B0B]">
                    {service.title}
                  </h3>
                  <p className="text-[16px] leading-[26px] font-medium text-[#393939]">
                    {service.description}
                  </p>
                </div>
              </Card>
            ))}

            <Card
              priority="strong"
              tone="yellow"
              interactive
              className="p-8 md:p-10 flex flex-col items-center justify-center text-center min-h-[450px]"
            >
              <div className="mb-7">
                <Image
                  src={services.ctaCard.image}
                  alt={services.ctaCard.title}
                  width={92}
                  height={92}
                  className="w-[92px] h-[92px]"
                />
              </div>
              <h3 className="text-[26px] leading-[36px] font-bold mb-3 text-[#0B0B0B]">
                {services.ctaCard.title}
              </h3>
              <p className="text-[16px] leading-[26px] font-medium text-[#393939] mb-8">
                {services.ctaCard.description}
              </p>
              <Button asChild variant="primary" size="lg" className="w-full max-w-[300px]">
                <Link href={services.ctaCard.href}>
                  <Mail className="w-5 h-5" />
                  {services.ctaCard.buttonLabel}
                </Link>
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
