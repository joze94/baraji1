import { FormEvent, useState } from "react";

const RECIPIENT_EMAIL = "jozekatalikawe@gmail.com";
const COMPANY_LABEL = "Baraji Construction";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = (formData.get("name") || "").toString().trim();
    const phone = (formData.get("phone") || "").toString().trim();
    const service = (formData.get("service") || "").toString().trim();
    const message = (formData.get("message") || "").toString().trim();

    if (!name || !phone || !message) {
      setError("Please fill in your name, phone, and message before sending.");
      return;
    }

    const subject = `New Baraji project request — ${service || "General"}`;
    const body = [
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Service: ${service || "Not specified"}`,
      "",
      "Message:",
      message,
      "",
      "---",
      "Sent from the Baraji Construction Company website contact form.",
    ].join("\n");

    const mailtoLink =
      `mailto:${RECIPIENT_EMAIL}` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    const link = document.createElement("a");
    link.href = mailtoLink;
    link.rel = "noopener";
    link.style.display = "none";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setSubmitted(true);
    form.reset();
  }

  return (
    <form onSubmit={handleSubmit} className="bg-[#211a14] p-6 text-white sm:p-8 lg:p-10">
      <p className="mb-6 border-l-2 border-[#f5c15c] pl-4 text-xs uppercase tracking-[0.22em] text-white/55">
        Messages are delivered to the {COMPANY_LABEL} team
      </p>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="space-y-2 text-sm font-semibold uppercase tracking-[0.22em] text-white/72">
          Name
          <input
            required
            name="name"
            className="w-full border border-white/15 bg-white/8 px-4 py-4 text-base font-normal normal-case tracking-normal text-white outline-none transition placeholder:text-white/35 focus:border-[#f5c15c]"
            placeholder="Your name"
          />
        </label>
        <label className="space-y-2 text-sm font-semibold uppercase tracking-[0.22em] text-white/72">
          Phone
          <input
            required
            name="phone"
            className="w-full border border-white/15 bg-white/8 px-4 py-4 text-base font-normal normal-case tracking-normal text-white outline-none transition placeholder:text-white/35 focus:border-[#f5c15c]"
            placeholder="Phone number"
          />
        </label>
      </div>
      <label className="mt-5 block space-y-2 text-sm font-semibold uppercase tracking-[0.22em] text-white/72">
        Service
        <select
          name="service"
          className="w-full border border-white/15 bg-[#332920] px-4 py-4 text-base font-normal normal-case tracking-normal text-white outline-none transition focus:border-[#f5c15c]"
        >
          <option>Interior design</option>
          <option>House plan</option>
          <option>Land survey</option>
          <option>Building construction</option>
          <option>Full project guidance</option>
        </select>
      </label>
      <label className="mt-5 block space-y-2 text-sm font-semibold uppercase tracking-[0.22em] text-white/72">
        Message
        <textarea
          required
          name="message"
          rows={5}
          className="w-full resize-none border border-white/15 bg-white/8 px-4 py-4 text-base font-normal normal-case tracking-normal text-white outline-none transition placeholder:text-white/35 focus:border-[#f5c15c]"
          placeholder="Tell us about your plot, rooms, or drawings needed."
        />
      </label>
      <button className="mt-6 w-full bg-[#f5c15c] px-7 py-4 text-sm font-black uppercase tracking-[0.22em] text-[#211a14] transition hover:bg-white">
        Send to {COMPANY_LABEL}
      </button>
      {error && (
        <p className="mt-5 border-l-2 border-red-400 pl-4 text-sm leading-6 text-red-200">{error}</p>
      )}
      {submitted && !error && (
        <p className="mt-5 border-l-2 border-[#f5c15c] pl-4 text-sm leading-6 text-white/78">
          Your default email app is now opening with the message addressed to the {COMPANY_LABEL} team. Review the draft and click send to deliver the request.
        </p>
      )}
    </form>
  );
}
