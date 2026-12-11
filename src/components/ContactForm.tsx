"use client";

import { useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        const form = event.currentTarget;
        if (!form.checkValidity()) {
          setStatus("error");
          form.reportValidity();
          return;
        }
        setStatus("success");
        form.reset();
      }}
      className="grid gap-5"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-[9px] uppercase tracking-[0.18em] text-[#78866B]">Name<input required name="name" className="mt-2 w-full border-b border-[#174C3C]/25 bg-transparent py-3 text-sm normal-case tracking-normal text-[#292B26] outline-none focus:border-[#174C3C]" /></label>
        <label className="text-[9px] uppercase tracking-[0.18em] text-[#78866B]">Email<input required type="email" name="email" className="mt-2 w-full border-b border-[#174C3C]/25 bg-transparent py-3 text-sm normal-case tracking-normal text-[#292B26] outline-none focus:border-[#174C3C]" /></label>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-[9px] uppercase tracking-[0.18em] text-[#78866B]">Phone<input name="phone" type="tel" className="mt-2 w-full border-b border-[#174C3C]/25 bg-transparent py-3 text-sm normal-case tracking-normal text-[#292B26] outline-none focus:border-[#174C3C]" /></label>
        <label className="text-[9px] uppercase tracking-[0.18em] text-[#78866B]">Subject<input required name="subject" className="mt-2 w-full border-b border-[#174C3C]/25 bg-transparent py-3 text-sm normal-case tracking-normal text-[#292B26] outline-none focus:border-[#174C3C]" /></label>
      </div>
      <label className="text-[9px] uppercase tracking-[0.18em] text-[#78866B]">Message<textarea required name="message" rows={5} className="mt-2 w-full resize-y border-b border-[#174C3C]/25 bg-transparent py-3 text-sm normal-case tracking-normal text-[#292B26] outline-none focus:border-[#174C3C]" /></label>
      <button type="submit" className="mt-4 inline-flex w-fit items-center justify-center bg-[#174C3C] px-8 py-4 text-[9px] uppercase tracking-[0.2em] text-[#F3EBDD] transition hover:bg-[#10382E]">Send Enquiry</button>
      {status === "success" && <p role="status" className="border-l-2 border-[#78866B] pl-4 text-sm text-[#174C3C]">Demo received. This form is not yet connected to a delivery service.</p>}
      {status === "error" && <p role="alert" className="text-sm text-[#70533D]">Please complete the required fields.</p>}
    </form>
  );
}
