"use client";

import { useActionState, useEffect, useRef } from "react";
import { type ContactFormState, sendContactMessage } from "@/app/actions";

const initialState: ContactFormState = {
  status: "idle",
  message: "",
};

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [state, formAction, pending] = useActionState(
    sendContactMessage,
    initialState,
  );

  useEffect(() => {
    if (state.status === "success") {
      formRef.current?.reset();
    }
  }, [state.status]);

  return (
    <form
      ref={formRef}
      action={formAction}
      className="grid gap-4 rounded-md border border-[#d7cdb9] bg-white p-5 shadow-sm sm:p-6"
    >
      <label className="grid gap-2 text-sm font-semibold text-[#17231d]">
        Name
        <input
          className="h-12 rounded-md border border-[#cfc4ad] px-4 text-base font-normal outline-none transition focus:border-[#8d6b21] focus:ring-2 focus:ring-[#e6c56f]/35"
          type="text"
          name="name"
          autoComplete="name"
          required
        />
      </label>
      <label className="grid gap-2 text-sm font-semibold text-[#17231d]">
        Email
        <input
          className="h-12 rounded-md border border-[#cfc4ad] px-4 text-base font-normal outline-none transition focus:border-[#8d6b21] focus:ring-2 focus:ring-[#e6c56f]/35"
          type="email"
          name="email"
          autoComplete="email"
          required
        />
      </label>
      <label className="grid gap-2 text-sm font-semibold text-[#17231d]">
        Property or investment note
        <textarea
          className="min-h-32 rounded-md border border-[#cfc4ad] px-4 py-3 text-base font-normal outline-none transition focus:border-[#8d6b21] focus:ring-2 focus:ring-[#e6c56f]/35"
          name="message"
          required
        />
      </label>
      <button
        className="mt-2 h-12 rounded-md bg-[#17231d] px-6 text-sm font-bold uppercase tracking-[0.08em] text-[#fffaf0] transition hover:bg-[#284235] disabled:cursor-not-allowed disabled:opacity-65"
        type="submit"
        disabled={pending}
      >
        {pending ? "Sending..." : "Request Review"}
      </button>
      {state.message ? (
        <p
          className={
            state.status === "success"
              ? "text-sm font-semibold text-[#315c42]"
              : "text-sm font-semibold text-[#9f341b]"
          }
          aria-live="polite"
        >
          {state.message}
        </p>
      ) : null}
    </form>
  );
}
