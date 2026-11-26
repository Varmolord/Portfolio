"use client";

import { useActionState } from "react";
import { sendMessage, type ContactState } from "@/app/actions";

type Labels = {
  name: string;
  email: string;
  message: string;
  send: string;
  sending: string;
  sent: string;
  errorInvalid: string;
  errorServer: string;
};

export function ContactForm({ lang, t }: { lang: string; t: Labels }) {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendMessage, {
    status: "idle",
  });

  if (state.status === "sent") {
    return (
      <p className="notice notice-ok" role="status">
        {t.sent}
      </p>
    );
  }

  return (
    <form action={action} className="form" noValidate={false}>
      <input type="hidden" name="lang" value={lang} />
      <div className="hp" aria-hidden="true">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="field-row">
        <label className="field">
          <span>{t.name}</span>
          <input name="name" required maxLength={100} autoComplete="name" />
        </label>
        <label className="field">
          <span>{t.email}</span>
          <input name="email" type="email" required maxLength={200} autoComplete="email" />
        </label>
      </div>
      <label className="field">
        <span>{t.message}</span>
        <textarea name="message" required minLength={10} maxLength={5000} rows={6} />
      </label>

      {state.status === "invalid" && (
        <p className="notice notice-err" role="alert">{t.errorInvalid}</p>
      )}
      {state.status === "error" && (
        <p className="notice notice-err" role="alert">{t.errorServer}</p>
      )}

      <button type="submit" disabled={pending}>
        {pending ? t.sending : t.send}
      </button>
    </form>
  );
}
