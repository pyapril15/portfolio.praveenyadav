type LogLevel = "debug" | "info" | "warn" | "error"

interface LogMeta {
  scope: string
  action?: string
  code?: string
  error?: unknown
  [key: string]: unknown
}

const SENSITIVE_KEY_PATTERN = /(token|secret|key|password|authorization|cookie)/i
const REDACTED = "[REDACTED]"
const IS_PRODUCTION = process.env.NODE_ENV === "production"

function sanitizeString(value: string): string {
  return value
    .replace(/Bearer\s+[A-Za-z0-9._~+/=-]+/gi, `Bearer ${REDACTED}`)
    .replace(/sb_secret_[A-Za-z0-9_-]+/g, REDACTED)
    .replace(/(https?:\/\/[^:/\s]+:)[^@\s]+@/gi, `$1${REDACTED}@`)
}

function redactValue(value: unknown, seen = new WeakSet<object>()): unknown {
  if (value === null || value === undefined) return value
  if (typeof value === "string") return sanitizeString(value)
  if (typeof value === "number" || typeof value === "boolean") return value
  if (value instanceof Error) return sanitizeString(value.message)
  if (typeof value !== "object") return String(value)

  if (seen.has(value)) return "[Circular]"
  seen.add(value)

  if (Array.isArray(value)) {
    return value.map((item) => redactValue(item, seen))
  }

  const out: Record<string, unknown> = {}
  for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
    if (SENSITIVE_KEY_PATTERN.test(k)) {
      out[k] = REDACTED
    } else {
      out[k] = redactValue(v, seen)
    }
  }
  return out
}

function serializeError(error: unknown): string | undefined {
  if (!error) return undefined
  if (error instanceof Error) return sanitizeString(error.message)
  if (typeof error === "string") return sanitizeString(error)
  try {
    return JSON.stringify(redactValue(error))
  } catch {
    return String(error)
  }
}

function emit(level: LogLevel, message: string, meta: LogMeta) {
  // Keep production logs quiet for info/debug chatter (e.g. cache:hit/miss/set)
  if ((level === "info" || level === "debug") && IS_PRODUCTION) {
    return
  }

  const { error, ...rest } = meta
  const safeMeta = redactValue(rest) as Record<string, unknown>
  const entry = {
    level,
    message: sanitizeString(message),
    timestamp: new Date().toISOString(),
    ...safeMeta,
    ...(error ? { error: serializeError(error) } : {}),
  }

  const line = JSON.stringify(entry)
  if (level === "error") console.error(line)
  else if (level === "warn") console.warn(line)
  else if (level === "debug") console.debug(line)
  else console.info(line)
}

export const logger = {
  debug: (message: string, meta: LogMeta) => emit("debug", message, meta),
  info: (message: string, meta: LogMeta) => emit("info", message, meta),
  warn: (message: string, meta: LogMeta) => emit("warn", message, meta),
  error: (message: string, meta: LogMeta) => emit("error", message, meta),
}
