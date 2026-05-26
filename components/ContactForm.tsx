"use client";

import { FormEvent, useState } from "react";

type Status = {
  kind: "idle" | "loading" | "success" | "error";
  message?: string;
};

export function ContactForm() {
  const [status, setStatus] = useState<Status>({
    kind: "idle",
  });

  async function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const website = String(formData.get("website") || "").trim();

    // spam protection
    if (website) {
      form.reset();
      return;
    }

    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const subject = String(formData.get("subject") || "").trim();
    const message = String(formData.get("message") || "").trim();

    setStatus({ kind: "loading" });

    try {
      const whatsappNumber = "918175022207";

      // Professional WhatsApp Message
      const whatsappMessage = `
━━━━━━━━━━━━━━━━━━━━━━
🚀 *NEW PROJECT ENQUIRY*
━━━━━━━━━━━━━━━━━━━━━━

👤 *Client Name*
${name}

📧 *Email Address*
${email}

📌 *Project Subject*
${subject}

💬 *Project Details*
${message}

━━━━━━━━━━━━━━━━━━━━━━
🌐 *Source:* Portfolio Website
⏰ *Submitted:* ${new Date().toLocaleString("en-IN")}
━━━━━━━━━━━━━━━━━━━━━━

Thank you for contacting.
I will get back to you shortly.
`;

      const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        whatsappMessage
      )}`;

      window.open(whatsappURL, "_blank");

      form.reset();

      setStatus({
        kind: "success",
        message: "Opening WhatsApp...",
      });
    } catch (error) {
      setStatus({
        kind: "error",
        message: "Unable to open WhatsApp.",
      });
    }
  }

  return (
    <form className="contact-form" onSubmit={submitForm}>
      <div className="form-header">
       
      </div>

      <div className="form-pair">
        <label>
          Your name
          <input
            type="text"
            name="name"
            placeholder="Full name"
            required
          />
        </label>

        <label>
          Email address
          <input
            type="email"
            name="email"
            placeholder="name@email.com"
            required
          />
        </label>
      </div>

      <label>
        Subject
        <input
          type="text"
          name="subject"
          placeholder="Project enquiry"
          required
        />
      </label>

      <label className="hidden-field" aria-hidden="true">
        Leave this empty
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
        />
      </label>

      <label>
        Message
        <textarea
          name="message"
          rows={5}
          placeholder="Tell me about your website or application."
          required
        />
      </label>

      <button
        className="button button-primary send-button"
        type="submit"
        disabled={status.kind === "loading"}
      >
        {status.kind === "loading"
          ? "Opening WhatsApp..."
          : "Send enquiry"}

        <span aria-hidden="true"> → </span>
      </button>

      <p className="form-note">
      </p>

      {status.kind !== "idle" &&
        status.kind !== "loading" && (
          <p
            className={`form-status ${status.kind}`}
            role="status"
          >
            {status.message}
          </p>
        )}
    </form>
  );
}