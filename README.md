# Global Med Care — React website

A responsive Vite + React starter website for an international medical-tourism facilitation business in India.

## Run locally

1. Install Node.js (LTS).
2. In this folder run `npm install`.
3. Run `npm run dev` and open the local URL shown in the terminal.
4. Run `npm run build` to create the production build in `dist/`.

## Required launch configuration

Before publishing, edit `src/main.jsx`:

- Replace `REPLACE_WITH_INTERNATIONAL_WHATSAPP_NUMBER` with the WhatsApp number in international format (digits only, including country code).
- Replace `REPLACE_WITH_BUSINESS_EMAIL` with the real enquiry email address. The current demo form opens the visitor's email application; it does not securely submit/store enquiries.
- Add a real privacy notice and update `/privacy.html` (starter page not included yet) or change/remove that footer link until the notice exists.

## Before going live

- Replace stock imagery with licensed, authentic images. Do not imply pictured facilities are partner hospitals.
- Add only verified hospital/clinic partnerships, provider credentials, accreditation details, treatment prices and testimonials, with permission.
- Have an India-qualified lawyer review the business model, patient-facing claims, contracts, referral arrangements, privacy notice, consent and cross-border data handling.
- Set up a secure form provider with appropriate access controls, retention, encryption and consent. Do not collect medical records, passport copies or detailed health information through this basic form.
- Add real registered business address, phone, business email, legal entity details, terms, cancellation/refund and complaints process as applicable.
- Confirm the provider's current credentials and that any quoted estimate is issued/approved by the treating provider. Do not promise outcomes or guaranteed savings.
- Configure SEO metadata, analytics consent where required, domain, HTTPS and accessibility checks.

## Hosting

Build with `npm run build`. Deploy the `dist` directory to Cloudflare Pages (or another static host). For Cloudflare Pages, connect this repository, set build command to `npm run build`, and output directory to `dist`.
