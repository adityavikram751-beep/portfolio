# Nandini Tiwari Portfolio

Professional portfolio built with Next.js App Router, TypeScript and custom responsive styling.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Enable enquiry emails

The contact form uses `@emailjs/browser` to deliver enquiries to `adityavikram751@gmail.com`.

1. Create an EmailJS account at `https://www.emailjs.com`.
2. Add an email service and create a contact template.
3. In the template, set the receiving address to `adityavikram751@gmail.com`.
4. Use template variables: `from_name`, `from_email`, `subject`, `message`, `to_email` and `reply_to`.
5. Copy `.env.example` to `.env.local` and fill in the EmailJS service ID, template ID and public key.
6. Restart the development server.

Until EmailJS values are configured, submitting the form opens a pre-filled email addressed to `adityavikram751@gmail.com`.

## Theme and responsive UI

The header includes persistent light/dark mode switching and LinkedIn/GitHub profile icons. The landing page and enquiry footer adapt for mobile, tablet and desktop widths.

## Hero visual

The landing-page hero uses the professional portrait at `public/profile-professional.png`.

## Resume

The resume download in the navigation points to `public/resume.pdf`.
