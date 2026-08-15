/**
 * StarEleven — Form Submission Handler + Calendar Booking Sync
 * --------------------------------------------------------------
 * Paste this into Extensions > Apps Script in your Google Sheet,
 * then deploy as a Web App (see setup steps in the chat).
 *
 * PART 1 — doPost(e): handles FOUR forms from the website, routed by
 * "formType":
 *  - Contact form   -> "Contact Submissions" tab + email
 *  - Waitlist form  -> "Waitlist Signups" tab + email
 *  - Chatbot lead   -> "Chatbot Leads" tab + email
 *  - Newsletter     -> "Newsletter Signups" tab + email
 *
 * If a submission fails for ANY reason (most commonly: a tab name
 * below doesn't match exactly), you get an EMAIL explaining what went
 * wrong instead of it failing silently — this was the cause of
 * submissions "disappearing" with no Sheet row and no notification.
 *
 * PART 2 — checkNewBookings(): a separate function that syncs new
 * Google Calendar appointment-schedule bookings into a "Bookings" tab
 * and emails you, regardless of which Google account owns the
 * calendar. Needs its own time-driven trigger (see setup steps).
 *
 * Make sure your Sheet has these FIVE tabs (exact names, case-sensitive)
 * BEFORE deploying, each with a header row:
 *
 *  "Contact Submissions": Timestamp | Name | Email | Company | Service | Message
 *  "Waitlist Signups":    Timestamp | Email
 *  "Chatbot Leads":       Timestamp | Name | Email | WhatsApp
 *  "Newsletter Signups":  Timestamp | Email
 *  "Bookings":            Booked At | Title | Guest Email | Call Time | Details
 */

// ---- Settings ----
var NOTIFY_EMAIL = "hello@starelevenai.com";

// The Google account/email that owns the Calendar with your Appointment
// Schedule (the one bookings currently land in).
var CALENDAR_ID = "elevenstars1122@gmail.com";

// ============================================================
// PART 1 — Website form submissions
// ============================================================
function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var ss = SpreadsheetApp.getActiveSpreadsheet();

    if (data.formType === "waitlist") {
      appendAndNotify(
        ss, "Waitlist Signups",
        [new Date(), data.email || ""],
        "New StarEleven Hub waitlist signup",
        "New waitlist signup:\n\nEmail: " + (data.email || "")
      );
    } else if (data.formType === "chatbot") {
      appendAndNotify(
        ss, "Chatbot Leads",
        [new Date(), data.name || "", data.email || "", data.whatsapp || ""],
        "New chatbot lead — " + (data.name || "Unknown"),
        "New lead captured via the website chatbot:\n\n" +
          "Name: " + (data.name || "") + "\n" +
          "Email: " + (data.email || "") + "\n" +
          "WhatsApp: " + (data.whatsapp || "")
      );
    } else if (data.formType === "newsletter") {
      appendAndNotify(
        ss, "Newsletter Signups",
        [new Date(), data.email || ""],
        "New newsletter signup",
        "New newsletter signup:\n\nEmail: " + (data.email || "")
      );
    } else {
      appendAndNotify(
        ss, "Contact Submissions",
        [new Date(), data.name || "", data.email || "", data.company || "", data.service || "", data.message || ""],
        "New contact form submission — " + (data.name || "Unknown"),
        "New message from the StarEleven website:\n\n" +
          "Name: " + (data.name || "") + "\n" +
          "Email: " + (data.email || "") + "\n" +
          "Company: " + (data.company || "") + "\n" +
          "Service interested in: " + (data.service || "") + "\n\n" +
          "Message:\n" + (data.message || "")
      );
    }
  } catch (err) {
    // Never fail silently — email the actual error so it's always
    // visible instead of a submission just "disappearing".
    MailApp.sendEmail({
      to: NOTIFY_EMAIL,
      subject: "StarEleven website form — submission error",
      body:
        "A form submission failed to process:\n\n" + err.message +
        "\n\nRaw data received: " + e.postData.contents,
    });
  }

  return ContentService
    .createTextOutput(JSON.stringify({ result: "success" }))
    .setMimeType(ContentService.MimeType.JSON);
}

function appendAndNotify(ss, tabName, row, subject, body) {
  var sheet = ss.getSheetByName(tabName);
  if (!sheet) {
    throw new Error(
      'Sheet tab "' + tabName + '" not found. Check the tab name matches ' +
      "exactly, including capitalization and spacing."
    );
  }
  sheet.appendRow(row);
  MailApp.sendEmail({ to: NOTIFY_EMAIL, subject: subject, body: body });
}

// ============================================================
// PART 2 — Calendar booking sync (run on a time-driven trigger)
// ============================================================
function checkNewBookings() {
  var props = PropertiesService.getScriptProperties();
  var lastRunStr = props.getProperty("lastBookingCheck");
  var now = new Date();
  var windowStart = lastRunStr
    ? new Date(lastRunStr)
    : new Date(now.getTime() - 24 * 60 * 60 * 1000); // first run: look back 24h

  var calendar = CalendarApp.getCalendarById(CALENDAR_ID);
  if (!calendar) {
    MailApp.sendEmail({
      to: NOTIFY_EMAIL,
      subject: "StarEleven booking sync — calendar not accessible",
      body:
        "Couldn't access calendar: " + CALENDAR_ID + ".\n\n" +
        "Make sure this calendar is shared (at least \"See all event " +
        "details\") with whichever Google account owns this Sheet/script.",
    });
    return;
  }

  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName("Bookings");
  if (!sheet) {
    MailApp.sendEmail({
      to: NOTIFY_EMAIL,
      subject: "StarEleven booking sync — missing sheet tab",
      body: 'Add a "Bookings" tab to this Sheet to log calendar bookings.',
    });
    return;
  }

  // Look ahead 90 days for upcoming booked calls, then only process
  // ones actually CREATED (i.e. booked) since the last check — not
  // filtered by the call's start time, which is in the future.
  var searchEnd = new Date(now.getTime() + 90 * 24 * 60 * 60 * 1000);
  var events = calendar.getEvents(now, searchEnd);

  events.forEach(function (event) {
    var created = event.getDateCreated();
    if (created <= windowStart) return; // already handled on a previous run

    var guests = event.getGuestList();
    var guestEmail = guests.length > 0 ? guests[0].getEmail() : "";
    var title = event.getTitle();
    var description = event.getDescription();
    var startTime = event.getStartTime();

    // NOTE: First/Last Name and WhatsApp number (collected by your
    // Appointment Schedule intake form) are included in `description`
    // below — Google doesn't expose them as separate fields via the
    // Calendar API, only as text in the event description. Check a
    // real test booking's row in the Sheet; if the formatting needs
    // splitting into separate columns, tell me exactly what the
    // description text looks like and I'll adjust the parsing.
    sheet.appendRow([created, title, guestEmail, startTime, description]);

    MailApp.sendEmail({
      to: NOTIFY_EMAIL,
      subject: "New call booked — " + title,
      body:
        "New call booked via Google Calendar:\n\n" +
        "Booked by: " + title + "\n" +
        "Email: " + guestEmail + "\n" +
        "Call time: " + startTime + "\n\n" +
        "Details submitted:\n" + description,
    });
  });

  props.setProperty("lastBookingCheck", now.toISOString());
}