"use client";

import * as React from "react";
import { sendContactEmail } from "@/app/(site)/contact/actions";

export function ContactForm() {
  const [state, send, pending] = React.useActionState(sendContactEmail, { status: "idle" });
  const form = React.useRef<HTMLFormElement>(null);

  // React empties a form after every action, also when the message could not be sent. So the action is started by hand,
  // and the words go only when they have arrived. Without JavaScript the browser sends the form by itself.
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const words = new FormData(e.currentTarget);
    React.startTransition(() => send(words));
  };
  React.useEffect(() => {
    if (state.status === "success") form.current?.reset();
  }, [state]);

  return (
    <form ref={form} action={send} onSubmit={submit} className="sheet grid content-start gap-5 p-6 md:p-9">
      {/* A field people never see. Programs that fill in every field give themselves away with it. */}
      <div hidden>
        <label>
          Website <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label className="field">
        Your name
        <input name="name" autoComplete="name" maxLength={100} />
      </label>
      <label className="field">
        Your email, so that I can answer
        <input name="email" type="email" autoComplete="email" maxLength={254} />
      </label>
      <label className="field">
        Message
        <textarea name="message" required minLength={10} maxLength={4000} rows={7} />
      </label>
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" className="btn" disabled={pending}>
          {pending ? "Sending" : "Send it"}
        </button>
        <p role="status" className="min-w-0 flex-1">
          {state.status === "idle" ? null : state.message}
        </p>
      </div>
    </form>
  );
}
