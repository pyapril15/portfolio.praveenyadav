type LogLevel = "info" | "warn" | "error";

interface LogMeta {
  scope: string;
  action?: string;
  code?: string;
  error?: unknown;
  [key: string]: unknown;
}

function serializeError(error: unknown): string | undefined {
  if (!error) return undefined;
  if (error instanceof Error) return error.message;
  if (typeof error === "string") return error;
  try {
    return JSON.stringify(error);
  } catch {
    return String(error);
  }
}

function emit(level: LogLevel, message: string, meta: LogMeta) {
  const { error, ...rest } = meta;
  const entry = {
    level,
    message,
    timestamp: new Date().toISOString(),
    ...rest,
    ...(error ? { error: serializeError(error) } : {}),
  };

  if (level === "error") console.error(JSON.stringify(entry));
  else if (level === "warn") console.warn(JSON.stringify(entry));
  else console.info(JSON.stringify(entry));
}

export const logger = {
  info: (message: string, meta: LogMeta) => emit("info", message, meta),
  warn: (message: string, meta: LogMeta) => emit("warn", message, meta),
  error: (message: string, meta: LogMeta) => emit("error", message, meta),
};
