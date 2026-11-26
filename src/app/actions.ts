"use server";

import { getSupabase } from "@/lib/supabase";
import { hasLocale } from "@/content";

export type ContactState = { status: "idle" | "sent" | "invalid" | "error" };

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export async function sendMessage(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Honeypot: real people never fill the hidden "website" field.
  if (String(formData.get("website") ?? "").length > 0) return { status: "sent" };

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  const langRaw = String(formData.get("lang") ?? "cs");
  const lang = hasLocale(langRaw) ? langRaw : "cs";

  if (
    name.length < 1 || name.length > 100 ||
    !EMAIL.test(email) || email.length > 200 ||
    message.length < 10 || message.length > 5000
  ) {
    return { status: "invalid" };
  }

  const supabase = getSupabase();
  if (!supabase) return { status: "error" };

  const { error } = await supabase
    .from("contact_messages")
    .insert({ name, email, message, lang });

  if (error) {
    console.error("contact insert failed", error.message);
    return { status: "error" };
  }
  return { status: "sent" };
}

export async function registerView(): Promise<number | null> {
  const supabase = getSupabase();
  if (!supabase) return null;
  const { data, error } = await supabase.rpc("increment_page_view", { page_slug: "home" });
  if (error) {
    console.error("view count failed", error.message);
    return null;
  }
  return Number(data);
}
