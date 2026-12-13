Voyage 1 - static HTML version
- Open index.html (or upload this whole folder to any static host: Netlify, GitHub Pages, cPanel public_html).
- Forms: open js/static-forms.js and paste your form-backend URL (Formspree / Web3Forms) into FORM_ENDPOINT.
  Until then, enquiry/contact forms open the visitor's email app addressed to info@voyage-one.com.
  The careers form needs a backend (CV upload) - it shows an email-your-CV message until FORM_ENDPOINT is set.
- Removed (server-only): PHPMailer, mail-private/credentials, send-mail.php and the other mailers.
