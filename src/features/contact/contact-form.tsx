"use client"

import { useState, type FormEvent } from "react"
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { contactSchema, type ContactResult } from "@/schemas/contact.schema"
import type { DataState } from "@/schemas/common.schema"

interface FormValues {
  name: string
  email: string
  subject: string
  message: string
  company: string
}

type SubmitFeedback =
  | { kind: "idle" }
  | { kind: "success"; message: string }
  | { kind: "error"; message: string }

export function ContactForm() {
  const [form, setForm] = useState<FormValues>({
    name: "",
    email: "",
    subject: "",
    message: "",
    company: "",
  })
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof FormValues, string>>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [feedback, setFeedback] = useState<SubmitFeedback>({ kind: "idle" })

  function updateField<K extends keyof FormValues>(key: K, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }))
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev }
        delete next[key]
        return next
      })
    }
    if (feedback.kind !== "idle") setFeedback({ kind: "idle" })
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFeedback({ kind: "idle" })

    const parsed = contactSchema.safeParse(form)
    if (!parsed.success) {
      const nextErrors: Partial<Record<keyof FormValues, string>> = {}
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as keyof FormValues
        if (field && !nextErrors[field]) nextErrors[field] = issue.message
      }
      setFieldErrors(nextErrors)
      setFeedback({
        kind: "error",
        message: parsed.error.issues[0]?.message || "Please review the highlighted fields.",
      })
      return
    }

    setFieldErrors({})
    setIsSubmitting(true)
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      })

      const payload = (await response.json().catch(() => null)) as
        | (DataState<ContactResult> & {
            message?: string
            fieldErrors?: Partial<Record<keyof FormValues, string>>
          })
        | null

      if (payload?.status === "success") {
        setFeedback({
          kind: "success",
          message: payload.message || "Message sent! I'll get back to you as soon as possible.",
        })
        setForm({ name: "", email: "", subject: "", message: "", company: "" })
      } else if (payload?.status === "error") {
        if (payload.fieldErrors) setFieldErrors(payload.fieldErrors)
        setFeedback({ kind: "error", message: payload.message })
      } else {
        setFeedback({
          kind: "error",
          message: "Unable to send your message right now. Please try again.",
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
    <Card priority="strong" className="p-6 md:p-10">
      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        <div className="hidden" aria-hidden="true">
          <label htmlFor="contact-company">Company</label>
          <input
            id="contact-company"
            name="company"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={form.company}
            onChange={(e) => updateField("company", e.target.value)}
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label htmlFor="contact-name" className="block font-bold text-sm md:text-base">
              Your Name
            </label>
            <Input
              id="contact-name"
              name="name"
              value={form.name}
              onChange={(e) => updateField("name", e.target.value)}
              placeholder="e.g. Aarav Sharma"
              disabled={isSubmitting}
              aria-invalid={Boolean(fieldErrors.name)}
              className="border-2 border-black rounded-xl h-12 px-4 text-base placeholder:text-gray-500 cursor-text"
            />
            {fieldErrors.name && (
              <p className="text-sm font-medium text-red-600">{fieldErrors.name}</p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="contact-email" className="block font-bold text-sm md:text-base">
              Email Address
            </label>
            <Input
              id="contact-email"
              name="email"
              type="email"
              value={form.email}
              onChange={(e) => updateField("email", e.target.value)}
              placeholder="you@example.com"
              disabled={isSubmitting}
              aria-invalid={Boolean(fieldErrors.email)}
              className="border-2 border-black rounded-xl h-12 px-4 text-base placeholder:text-gray-500 cursor-text"
            />
            {fieldErrors.email && (
              <p className="text-sm font-medium text-red-600">{fieldErrors.email}</p>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="contact-subject" className="block font-bold text-sm md:text-base">
            Subject
          </label>
          <Input
            id="contact-subject"
            name="subject"
            value={form.subject}
            onChange={(e) => updateField("subject", e.target.value)}
            placeholder="Project inquiry, internship, collaboration..."
            disabled={isSubmitting}
            aria-invalid={Boolean(fieldErrors.subject)}
            className="border-2 border-black rounded-xl h-12 px-4 text-base placeholder:text-gray-500 cursor-text"
          />
          {fieldErrors.subject && (
            <p className="text-sm font-medium text-red-600">{fieldErrors.subject}</p>
          )}
        </div>

        <div className="space-y-2">
          <label htmlFor="contact-message" className="block font-bold text-sm md:text-base">
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={6}
            value={form.message}
            onChange={(e) => updateField("message", e.target.value)}
            placeholder="Tell me about your project, timeline, or question..."
            disabled={isSubmitting}
            aria-invalid={Boolean(fieldErrors.message)}
            className="w-full border-2 border-black rounded-xl p-4 text-base bg-white placeholder:text-gray-500 cursor-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed resize-y"
          />
          {fieldErrors.message && (
            <p className="text-sm font-medium text-red-600">{fieldErrors.message}</p>
          )}
        </div>

        {feedback.kind !== "idle" && (
          <div
            role="status"
            aria-live="polite"
            className={`p-4 rounded-xl border-2 border-black font-semibold text-sm md:text-base flex items-start gap-3 ${
              feedback.kind === "success"
                ? "bg-emerald-100 text-emerald-950"
                : "bg-red-100 text-red-950"
            }`}
          >
            {feedback.kind === "success" ? (
              <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
            )}
            <span>{feedback.message}</span>
          </div>
        )}

        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={isSubmitting}
          className="w-full sm:w-auto sm:min-w-[240px]"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Sending...
            </>
          ) : (
            <>
              <Send className="w-5 h-5" />
              Send message
            </>
          )}
        </Button>
      </form>
    </Card>
  )
}
