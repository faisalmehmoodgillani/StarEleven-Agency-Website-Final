/**
 * StarEleven — third-party integration endpoints.
 * Centralized here so every form/button references the same source of
 * truth instead of hardcoding URLs across components.
 */

// Google Apps Script Web App — receives all website form submissions
// (contact, waitlist, chatbot, newsletter) and writes them to the
// Google Sheet + sends email notifications. See
// google-apps-script/form-handler.gs for the script itself.
//
// NOTE: Apps Script Web Apps don't return CORS headers, so all fetch()
// calls to this URL use mode: "no-cors" — we can't read the response,
// but the request still reaches the script and runs.
export const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbz2feFGGkZwuvsl88VFRPjbtyhOWFaTWaPTypfvC-7yX69PpHKiLUILT2G5iB5Y9QRoiA/exec";

// Google Calendar Appointment Schedule — "Book a Free Call" buttons
// link here directly (opens in a new tab).
export const BOOKING_URL = "https://calendar.app.google/c5e85fsVZz2Erq1e7";