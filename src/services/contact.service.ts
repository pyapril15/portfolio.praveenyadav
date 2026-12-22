import { logger } from "@/lib/logger";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import {
  errorState,
  successState,
  type DataState,
} from "@/schemas/common.schema";
import type { ContactInput, ContactResult } from "@/schemas/contact.schema";

export async function submitContactMessage(
  input: ContactInput,
): Promise<DataState<ContactResult>> {
  // Honeypot trap: silently accept bot submissions without writing to the database.
  if (input.company && input.company.trim().length > 0) {
    return successState({ receivedAt: new Date().toISOString() }, "static");
  }

  const supabase = createServerSupabaseClient();
  if (!supabase) {
    return errorState(
      "The contact service is temporarily unavailable. Please email directly.",
      {
        code: "MISSING_BACKEND_CONFIG",
        retryable: false,
      },
    );
  }

  try {
    const { error } = await supabase.from("contact_messages").insert({
      name: input.name,
      email: input.email,
      subject: input.subject,
      message: input.message,
    });

    if (error) {
      logger.error("Failed to insert contact message.", {
        scope: "services.contact",
        code: error.code,
        error: error.message,
      });
      return errorState(
        "Could not send your message right now. Please try again shortly.",
        {
          code: "CONTACT_INSERT_ERROR",
          retryable: true,
        },
      );
    }

    return successState({ receivedAt: new Date().toISOString() }, "supabase");
  } catch (error) {
    logger.error("Unexpected error while submitting contact message.", {
      scope: "services.contact",
      error,
    });
    return errorState("Something went wrong. Please try again.", {
      code: "CONTACT_UNEXPECTED_ERROR",
      retryable: true,
    });
  }
}
