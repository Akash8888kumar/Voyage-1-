/*
 * Static-site form handler (replaces send-mail.php / contact-send-mail.php / career-application.php)
 *
 * Static hosting cannot send email by itself. Set FORM_ENDPOINT below to a form-backend URL
 * (e.g. Formspree: https://formspree.io/f/xxxxxxx  or Web3Forms / Getform) and every form on the
 * site will post there. While it is empty, enquiry/contact forms fall back to opening the visitor's
 * email app addressed to FALLBACK_EMAIL (career forms cannot attach a CV this way).
 */
(function () {
  var FORM_ENDPOINT = "";                    // <-- paste your form-backend URL here
  var FALLBACK_EMAIL = "info@voyage-one.com";
  var BACKENDS = /(send-mail|contact-send-mail|career-application)\.php/;
  var realFetch = window.fetch ? window.fetch.bind(window) : null;

  function ok() { return new Response("success", { status: 200 }); }
  function fail(msg) { return new Response(msg, { status: 200 }); }

  window.fetch = function (url, opts) {
    if (!BACKENDS.test(String(url))) { return realFetch(url, opts); }
    var data = opts && opts.body;

    if (FORM_ENDPOINT) {
      return realFetch(FORM_ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } })
        .then(function (r) { return r.ok ? ok() : fail("Could not send your message. Please try again or email " + FALLBACK_EMAIL); })
        .catch(function () { return fail("Network error. Please try again or email " + FALLBACK_EMAIL); });
    }

    if (/career-application/.test(String(url))) {
      return Promise.resolve(fail("Applications are not enabled yet. Please email your CV to " + FALLBACK_EMAIL));
    }

    var lines = [], subject = "Website enquiry";
    if (data && data.forEach) {
      data.forEach(function (v, k) {
        if (typeof v !== "string" || !v.trim()) return;
        if (k === "subject" || k === "_subject") { subject = v; return; }
        lines.push(k.replace(/([A-Z])/g, " $1").replace(/[_-]/g, " ") + ": " + v);
      });
    }
    window.location.href = "mailto:" + FALLBACK_EMAIL + "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(lines.join("\n"));
    return Promise.resolve(ok());
  };
})();
