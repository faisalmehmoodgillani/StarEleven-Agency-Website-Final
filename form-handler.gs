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
 * wrong instead of it failing silently.
 *
 * PART 2 — checkNewBookings(): syncs new Google Calendar
 * appointment-schedule bookings into a "Bookings" tab and emails you.
 * Needs its own time-driven trigger (see setup steps). Parses the
 * booker's Name/Email/WhatsApp out of Google's HTML-formatted event
 * description into clean, separate columns instead of raw HTML.
 *
 * Make sure your Sheet has these FIVE tabs (exact names, case-sensitive)
 * BEFORE deploying, each with a header row:
 *
 *  "Contact Submissions": Timestamp | Name | Email | Company | Service | Message
 *  "Waitlist Signups":    Timestamp | Email
 *  "Chatbot Leads":       Timestamp | Name | Email | WhatsApp
 *  "Newsletter Signups":  Timestamp | Email
 *  "Bookings":            Booked At | Name | Email | WhatsApp | Call Time
 */

// ---- Settings ----
var NOTIFY_EMAIL = "hello@starelevenai.com";

// The Google account/email that owns the Calendar with your Appointment
// Schedule (the one bookings currently land in).
var CALENDAR_ID = "elevenstars1122@gmail.com";

// ============================================================
// EMAIL TEMPLATE — shared HTML formatting for every notification
// ============================================================
function buildEmailHtml(heading, rows, footerNote) {
  var rowsHtml = rows
    .map(function (r) {
      var value = (r.value || "—").toString().replace(/\n/g, "<br>");
      return (
        '<tr>' +
        '<td style="padding:10px 14px;color:#7F7F76;font-size:12px;font-weight:700;' +
        'text-transform:uppercase;letter-spacing:0.04em;white-space:nowrap;vertical-align:top;' +
        'border-bottom:1px solid #EEEEEE;">' + r.label + '</td>' +
        '<td style="padding:10px 14px;color:#1A1A1A;font-size:14px;line-height:1.5;' +
        'border-bottom:1px solid #EEEEEE;">' + value + '</td>' +
        '</tr>'
      );
    })
    .join("");

  return (
    '<div style="font-family:Arial,Helvetica,sans-serif;max-width:540px;margin:0 auto;background:#f4f4f4;padding:24px 12px;">' +
      '<div style="background:#0A0A0A;padding:20px 24px;border-radius:10px 10px 0 0;">' +
        '<span style="color:#84CC16;font-weight:800;font-size:20px;letter-spacing:-0.02em;">Star<span style="color:#ffffff;">Eleven</span></span>' +
      '</div>' +
      '<div style="background:#ffffff;border:1px solid #e5e5e5;border-top:none;border-radius:0 0 10px 10px;padding:24px;">' +
        '<h2 style="margin:0 0 18px;color:#0A0A0A;font-size:18px;font-weight:800;">' + heading + '</h2>' +
        '<table style="width:100%;border-collapse:collapse;">' + rowsHtml + '</table>' +
      '</div>' +
      '<p style="color:#999999;font-size:11px;text-align:center;margin-top:14px;">' +
        (footerNote || "Sent automatically from starelevenai.com") +
      '</p>' +
    '</div>'
  );
}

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
        buildEmailHtml("New Waitlist Signup", [
          { label: "Email", value: data.email },
        ])
      );
    } else if (data.formType === "chatbot") {
      appendAndNotify(
        ss, "Chatbot Leads",
        [new Date(), data.name || "", data.email || "", data.whatsapp || ""],
        "New chatbot lead — " + (data.name || "Unknown"),
        buildEmailHtml("New Chatbot Lead", [
          { label: "Name", value: data.name },
          { label: "Email", value: data.email },
          { label: "WhatsApp", value: data.whatsapp },
        ])
      );
    } else if (data.formType === "newsletter") {
      appendAndNotify(
        ss, "Newsletter Signups",
        [new Date(), data.email || ""],
        "New newsletter signup",
        buildEmailHtml("New Newsletter Signup", [
          { label: "Email", value: data.email },
        ])
      );
    } else {
      appendAndNotify(
        ss, "Contact Submissions",
        [new Date(), data.name || "", data.email || "", data.company || "", data.service || "", data.message || ""],
        "New contact form submission — " + (data.name || "Unknown"),
        buildEmailHtml("New Contact Form Submission", [
          { label: "Name", value: data.name },
          { label: "Email", value: data.email },
          { label: "Company", value: data.company },
          { label: "Service", value: data.service },
          { label: "Message", value: data.message },
        ])
      );
    }
  } catch (err) {
    MailApp.sendEmail({
      to: NOTIFY_EMAIL,
      subject: "StarEleven website form — submission error",
      htmlBody: buildEmailHtml("Form Submission Error", [
        { label: "Error", value: err.message },
        { label: "Raw data", value: e.postData.contents },
      ], "This means a submission failed to save — check tab names match exactly."),
    });
  }

  return ContentService
    .createTextOutput(JSON.stringify({ result: "success" }))
    .setMimeType(ContentService.MimeType.JSON);
}

function appendAndNotify(ss, tabName, row, subject, htmlBody) {
  var sheet = ss.getSheetByName(tabName);
  if (!sheet) {
    throw new Error(
      'Sheet tab "' + tabName + '" not found. Check the tab name matches ' +
      "exactly, including capitalization and spacing."
    );
  }
  sheet.appendRow(row);
  MailApp.sendEmail({ to: NOTIFY_EMAIL, subject: subject, htmlBody: htmlBody });
}

// ============================================================
// PART 2 — Calendar booking sync (run on a time-driven trigger)
// ============================================================

// Google's Appointment Schedule intake form stores answers as
// HTML-formatted text in the event description, roughly:
//   <b>Booked by</b><br>Faisal Gillani<br>faisal@gmail.com
//   <br><b>Whatsapp number</b><br>+923001234567
// This pulls Name / Email / WhatsApp out of that into clean values
// instead of dumping the raw HTML into a Sheet cell.
function parseBookingDescription(description) {
  var text = (description || "")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/?b>/gi, "")
    .replace(/&nbsp;/gi, " ");

  var lines = text
    .split("\n")
    .map(function (l) { return l.trim(); })
    .filter(function (l) { return l.length > 0; });

  var name = "", email = "", whatsapp = "";
  var emailPattern = /^[\w.+-]+@[\w-]+\.[\w.-]+$/;

  for (var i = 0; i < lines.length; i++) {
    var line = lines[i];
    var lower = line.toLowerCase();
    if (lower === "booked by") {
      name = lines[i + 1] || "";
    } else if (emailPattern.test(line)) {
      email = line;
    } else if (lower.indexOf("whatsapp") === 0) {
      whatsapp = lines[i + 1] || "";
    }
  }

  return { name: name, email: email, whatsapp: whatsapp };
}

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
      htmlBody: buildEmailHtml("Booking Sync Error", [
        { label: "Calendar ID", value: CALENDAR_ID },
        { label: "Issue", value: "Calendar not accessible. Make sure it's shared (at least \"See all event details\") with whichever account owns this Sheet/script." },
      ]),
    });
    return;
  }

  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName("Bookings");
  if (!sheet) {
    MailApp.sendEmail({
      to: NOTIFY_EMAIL,
      subject: "StarEleven booking sync — missing sheet tab",
      htmlBody: buildEmailHtml("Booking Sync Error", [
        { label: "Issue", value: 'Add a "Bookings" tab to this Sheet to log calendar bookings.' },
      ]),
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
    var description = event.getDescription();
    var startTime = event.getStartTime();
    var parsed = parseBookingDescription(description);

    var name = parsed.name || event.getTitle();
    var email = parsed.email || guestEmail;
    var whatsapp = parsed.whatsapp;

    sheet.appendRow([created, name, email, whatsapp, startTime]);

    MailApp.sendEmail({
      to: NOTIFY_EMAIL,
      subject: "New call booked — " + name,
      htmlBody: buildEmailHtml("New Call Booked", [
        { label: "Name", value: name },
        { label: "Email", value: email },
        { label: "WhatsApp", value: whatsapp },
        { label: "Call time", value: startTime.toString() },
      ]),
    });
  });

  props.setProperty("lastBookingCheck", now.toISOString());
}