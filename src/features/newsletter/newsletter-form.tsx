"use client"

import { useState, type FormEvent } from "react"
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { CONTENT_CONFIG } from "@/config/content.config"
import { newsletterSchema, type NewsletterResult } from "@/schemas/newsletter.schema"
import type { DataState } from "@/schemas/common.schema"

type FormFeedback =
  | { kind: "idle" }
  | { kind: "success"; message: string }
  | { kind: "error"; message: string }

export function NewsletterForm() {
  const [email, setEmail] = useState("")
  const [company, setCompany] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [feedback, setFeedback] = useState<FormFeedback>({ kind: "idle" })

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFeedback({ kind: "idle" })

    const parsed = newsletterSchema.safeParse({ email, company })
    if (!parsed.success) {
      setFeedback({
        kind: "error",
        message: parsed.error.issues[0]?.message || "Please enter a valid email address.",
      })
      return
    }

    setIsSubmitting(true)
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      })

      const payload = (await response.json().catch(() => null)) as
        | (DataState<NewsletterResult> & { message?: string })
        | null

      if (payload?.status === "success") {
        const msg = payload.data.alreadySubscribed
          ? "You're already subscribed! Thanks for following along."
          : payload.message || "Subscribed! Thanks for joining the newsletter."
        setFeedback({ kind: "success", message: msg })
        setEmail("")
        setCompany("")
      } else if (payload?.status === "error") {
        setFeedback({ kind: "error", message: payload.message })
      } else {
        setFeedback({
          kind: "error",
          message: "Unable to subscribe right now. Please try again.",
        })
      }
    } catch {
      setFeedback({
        kind: "error",
        message: "Network error. Please check your connection and try again.",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="w-full">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="flex flex-col sm:flex-row gap-3 w-full md:min-w-[420px] lg:min-w-[480px]"
      >
        <div className="hidden" aria-hidden="true">
          <label htmlFor="newsletter-company">Company</label>
          <input
            id="newsletter-company"
            name="company"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />
        </div>

        <Input
          type="email"
          name="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            if (feedback.kind !== "idle") setFeedback({ kind: "idle" })
          }}
          placeholder={CONTENT_CONFIG.newsletter.placeholder}
          disabled={isSubmitting}
          aria-label="Email address for newsletter"
          className="flex-1 border-2 border-black rounded-xl px-4 h-12 md:h-13 text-base text-black placeholder:text-gray-500 cursor-text"
        />
        <Button
          type="submit"
          variant="primary"
          disabled={isSubmitting}
          className="h-12 md:h-13 px-6 whitespace-nowrap"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Saving
            </>
          ) : (
            CONTENT_CONFIG.newsletter.buttonLabel
          )}
        </Button>
      </form>

      {feedback.kind !== "idle" && (
        <p
          role="status"
          aria-live="polite"
          className={`mt-3 text-sm font-semibold flex items-center justify-center md:justify-end gap-2 ${
            feedback.kind === "success" ? "text-emerald-700" : "text-red-600"
          }`}
        >
          {feedback.kind === "success" ? (
            <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
          )}
          <span>{feedback.message}</span>
        </p>
      )}
    </div>
  )
}
