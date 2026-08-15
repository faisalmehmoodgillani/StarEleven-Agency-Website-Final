/**
 * StarEleven — Form Submission Handler
 * ------------------------------------
 * Paste this into Extensions > Apps Script in your Google Sheet,
 * then deploy as a Web App (see setup steps).
 *
 * Handles TWO forms from the website, routed by "formType":
 *  - Contact form  -> writes a row to "Contact Submissions" + emails you
 *  - Waitlist form -> writes a row to "Waitlist Signups" + emails you
 *
 * This replaces Formspree entirely — MailApp is Google's own free email
 * service (part of every Google account, no separate signup, no monthly
 * submission cap for normal small-business volume).
 *
 * Make sure your Sheet has these two tabs (exact names) BEFORE
 * deploying, each with a header row:
 *
 *  "Contact Submissions": Timestamp | Name | Email | Company | Service | Message
 *  "Waitlist Signups":    Timestamp | Email
 */

// Change this to wherever you want submission notifications sent.
var NOTIFY_EMAIL = "hello@starelevenai.com";

function doPost(e) {
  var data = JSON.parse(e.postData.contents);
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet;

  if (data.formType === "waitlist") {
    sheet = ss.getSheetByName("Waitlist Signups");
    sheet.appendRow([new Date(), data.email || ""]);

    MailApp.sendEmail({
      to: NOTIFY_EMAIL,
      subject: "New StarEleven Hub waitlist signup",
      body: "New waitlist signup:\n\nEmail: " + (data.email || ""),
    });
  } else {
    sheet = ss.getSheetByName("Contact Submissions");
    sheet.appendRow([
      new Date(),
      data.name || "",
      data.email || "",
      data.company || "",
      data.service || "",
      data.message || "",
    ]);

    MailApp.sendEmail({
      to: NOTIFY_EMAIL,
      subject: "New contact form submission — " + (data.name || "Unknown"),
      body:
        "New message from the StarEleven website:\n\n" +
        "Name: " + (data.name || "") + "\n" +
        "Email: " + (data.email || "") + "\n" +
        "Company: " + (data.company || "") + "\n" +
        "Service interested in: " + (data.service || "") + "\n\n" +
        "Message:\n" + (data.message || ""),
    });
  }

  return ContentService
    .createTextOutput(JSON.stringify({ result: "success" }))
    .setMimeType(ContentService.MimeType.JSON);
}