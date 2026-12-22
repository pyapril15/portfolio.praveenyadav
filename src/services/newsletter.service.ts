import { logger } from "@/lib/logger";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import {
  errorState,
  successState,
  type DataState,
} from "@/schemas/common.schema";
import type {
  NewsletterInput,
  NewsletterResult,
} from "@/schemas/newsletter.schema";

export async function subscribeToNewsletter(
  input: NewsletterInput,
): Promise<DataState<NewsletterResult>> {
  // Honeypot trap: silently accept bot submissions without writing to the database.
  if (input.company && input.company.trim().length > 0) {
    return successState(
      { email: input.email, alreadySubscribed: false },
      "static",
    );
  }

  const supabase = createServerSupabaseClient();
  if (!supabase) {
    return errorState(
      "Newsletter signup is temporarily unavailable. Please try again later.",
      {
        code: "MISSING_BACKEND_CONFIG",
        retryable: false,
      },
    );
  }

  try {
    const { error } = await supabase
      .from("newsletter_subscribers")
      .insert({ email: input.email });

    if (error) {
      if (error.code === "23505" || /duplicate|unique/i.test(error.message)) {
        return successState(
          { email: input.email, alreadySubscribed: true },
          "supabase",
        );
      }

      logger.error("Failed to insert newsletter subscriber.", {
        scope: "services.newsletter",
        code: error.code,
        error: error.message,
      });
      return errorState(
        "Unable to subscribe right now. Please try again shortly.",
        {
          code: "NEWSLETTER_INSERT_ERROR",
          retryable: true,
        },
      );
    }

    return successState(
      { email: input.email, alreadySubscribed: false },
      "supabase",
    );
  } catch (error) {
    logger.error("Unexpected error while subscribing to newsletter.", {
      scope: "services.newsletter",
      error,
    });
    return errorState("Something went wrong. Please try again.", {
      code: "NEWSLETTER_UNEXPECTED_ERROR",
      retryable: true,
    });
  }
}
