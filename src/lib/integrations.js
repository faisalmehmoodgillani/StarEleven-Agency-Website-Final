/**
 * Central place for third-party integration URLs. Update these here
 * once instead of hunting through multiple components.
 */

// Google Apps Script Web App — handles Contact form + Product waitlist
// submissions: writes each one to Google Sheets and emails a
// notification (see google-apps-script/form-handler.gs).
//
// Note: Apps Script Web Apps don't return CORS headers, so requests are
// sent with mode: "no-cors". This means we can't read the actual
// response/status back in the browser — the UI shows success as soon as
// the request is sent, not once it's confirmed processed. This is a
// known limitation of using Apps Script this way, not a bug.
export const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbz2feFGGkZwuvsl88VFRPjbtyhOWFaTWaPTypfvC-7yX69PpHKiLUILT2G5iB5Y9QRoiA/exec";

// Google Calendar booking link — used by every "Book a Free Call" button
// site-wide (Header, Hero, Final CTA, Contact page).
export const BOOKING_URL = "https://calendar.app.google/c5e85fsVZz2Erq1e7";