// SOSP website enquiry endpoint (Google Apps Script web app).
// Paste into the dedicated account's Apps Script project, then
// Deploy -> Manage deployments -> Edit -> New version (keeps the same URL/ID).
//
// Hardening vs the previous version:
// - validates email shape and field lengths server-side
// - global hourly cap via CacheService (blunts quota-exhaustion floods;
//   legitimate volume is far below this)
// - honeypot field ("website") silently drops bot posts
// - failures return { success: false } AND the website now checks that
//   field instead of trusting HTTP 200 alone

function doPost(e) {
  var data = {};
  try {
    data = JSON.parse((e.postData && e.postData.contents) || "{}");
  } catch (err) {
    data = (e && e.parameter) || {};
  }

  // Honeypot: humans never see/fill this field.
  if (data.website) {
    return jsonOut({ success: true });
  }

  // Basic validation (defence in depth; the site validates too).
  var email = String(data.email || "");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return jsonOut({ success: false, error: "invalid_email" });
  }
  if (String(data.message || "").length > 5000) {
    return jsonOut({ success: false, error: "message_too_long" });
  }

  // Global hourly cap: protects the daily MailApp quota from floods.
  var cache = CacheService.getScriptCache();
  var hourKey = "enquiry_count_" + Math.floor(Date.now() / 3600000);
  var count = parseInt(cache.get(hourKey) || "0", 10);
  if (count >= 30) {
    return jsonOut({ success: false, error: "rate_limited" });
  }
  cache.put(hourKey, String(count + 1), 3600);

  var recipient = "amitshyamsukha@sospackaging.com";
  var subject = "SOSP Contact Form Submission";
  var body = Object.entries(data)
    .filter(function ([k]) { return k !== "website"; })
    .map(function ([k, v]) { return k + ": " + (Array.isArray(v) ? v.join(", ") : v); })
    .join("\n");

  try {
    MailApp.sendEmail(recipient, subject, body);
    return jsonOut({ success: true });
  } catch (err) {
    return jsonOut({ success: false, error: String(err) });
  }
}

function jsonOut(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
