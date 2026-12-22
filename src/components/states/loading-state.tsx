import { Rocket } from "lucide-react"
import { Card } from "@/components/ui/card"
import { SafeImage } from "@/components/ui/safe-image"
import { ASSETS_CONFIG } from "@/config/assets.config"

interface LoadingStateProps {
  label?: string
  subtitle?: string
}

/**
 * Branded Neo-brutalist loading card with pulsing avatar and a smooth
 * animated progress bar featuring a gliding circular rocket indicator.
 */
export function LoadingState({
  label = "Loading showcase...",
  subtitle = "Preparing projects, skills & notes",
}: LoadingStateProps) {
  return (
    <Card
      priority="strong"
      role="status"
      aria-live="polite"
      className="max-w-md w-full mx-auto p-8 text-center space-y-6"
    >
      <div className="flex flex-col items-center gap-4">
        <div className="relative w-16 h-16 rounded-full border-2 border-black bg-[#FFC224] overflow-hidden animate-pulse">
          <SafeImage
            src={ASSETS_CONFIG.brand.faviconSvg}
            fallbackSrc={ASSETS_CONFIG.brand.faviconSvg}
            alt="Praveen Yadav"
            fill
            className="object-cover"
            sizes="64px"
          />
        </div>

        <div className="space-y-1">
          <h2 className="font-bold text-xl text-[#0B0B0B]">{label}</h2>
          <p className="text-sm font-medium text-neutral-600">{subtitle}</p>
        </div>
      </div>

      {/* Neo-brutalist progress bar + gliding circular icon indicator */}
      <div className="relative pt-3 pb-2">
        <div className="relative w-full h-4 bg-neutral-100 border-2 border-black rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-[#FFC224] via-[#FF6B7A] to-[#2F81F7] rounded-full animate-loading-fill" />
        </div>

        <div
          aria-hidden="true"
          className="absolute top-1/2 w-9 h-9 rounded-full bg-[#FFC224] border-2 border-black shadow-[2px_2px_0_0_#000] flex items-center justify-center animate-loading-rider"
        >
          <Rocket className="w-4 h-4 text-[#0B0B0B]" strokeWidth={2.5} />
        </div>
      </div>
    </Card>
  )
}
