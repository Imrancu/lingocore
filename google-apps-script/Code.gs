/**
 * LingoCore - Request a Quote Google Sheets Backend (Google Apps Script)
 *
 * How to set up:
 * 1. Create a new Google Sheet (e.g., "LingoCore Quote Requests").
 * 2. In the Sheet, open Extensions -> Apps Script.
 * 3. Paste this entire file into Code.gs and save.
 * 4. (Optional) Create a Google Drive folder for uploaded client files,
 *    copy its folder ID from the URL, and set UPLOAD_FOLDER_ID below.
 *    If left empty, files will be saved in a folder named "LingoCore Quote Uploads"
 *    in your Google Drive root.
 * 5. Click Deploy -> New deployment -> Select type: "Web app".
 *    - Description: "LingoCore Quote API"
 *    - Execute as: "Me"
 *    - Who has access: "Anyone"
 * 6. Authorize the script when prompted and copy the Web App URL.
 * 7. Add the Web App URL to your project's `.env` file (or GitHub Actions secret/var):
 *    VITE_QUOTE_WEBHOOK_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
 */

const SHEET_NAME = "Quote Requests";
const UPLOAD_FOLDER_ID = ""; // Optional: paste Google Drive folder ID here
const DEFAULT_UPLOAD_FOLDER_NAME = "LingoCore Quote Uploads";
const NOTIFICATION_EMAIL = ""; // Optional: e.g. "info@lingocore.org"

const HEADERS = [
  "Submitted At",
  "Full Name",
  "Company / Organization",
  "Business Email",
  "Phone Number",
  "Service Required",
  "Source Language",
  "Target Language",
  "Type of Project",
  "Estimated Volume / Duration",
  "Project Deadline",
  "Project Description",
  "Uploaded File",
  "Source Page",
];

function doPost(e) {
  try {
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : "{}";
    const data = JSON.parse(raw);

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
      sheet.appendRow(HEADERS);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
      sheet.setFrozenRows(1);
    } else if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
      sheet.setFrozenRows(1);
    }

    let fileUrl = "";
    if (data.fileBase64 && data.fileName) {
      fileUrl = saveUploadedFile(
        data.fileBase64,
        data.fileName,
        data.fileMimeType || "application/octet-stream",
        data.fullName || "Client"
      );
    }

    const row = [
      data.submittedAt || new Date().toISOString(),
      data.fullName || "",
      data.company || "",
      data.email || "",
      data.phone || "",
      data.serviceRequired || "",
      data.sourceLanguage || "",
      data.targetLanguage || "",
      data.projectType || "",
      data.estimatedVolume || "",
      data.projectDeadline || "",
      data.projectDescription || "",
      fileUrl,
      data.sourceUrl || "",
    ];

    sheet.appendRow(row);

    if (NOTIFICATION_EMAIL) {
      sendNotificationEmail(data, fileUrl);
    }

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true, message: "Quote request saved." })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: err && err.message ? err.message : String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService.createTextOutput(
    JSON.stringify({ ok: true, service: "LingoCore Quote Webhook" })
  ).setMimeType(ContentService.MimeType.JSON);
}

function saveUploadedFile(base64Data, fileName, mimeType, clientName) {
  const folder = getUploadFolder();
  const cleanBase64 = base64Data.indexOf(",") !== -1 ? base64Data.split(",")[1] : base64Data;
  const bytes = Utilities.base64Decode(cleanBase64);
  const safePrefix = String(clientName).replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 30);
  const timestamp = Utilities.formatDate(new Date(), "UTC", "yyyyMMdd-HHmmss");
  const blob = Utilities.newBlob(bytes, mimeType, timestamp + "_" + safePrefix + "_" + fileName);
  const file = folder.createFile(blob);
  return file.getUrl();
}

function getUploadFolder() {
  if (UPLOAD_FOLDER_ID) {
    return DriveApp.getFolderById(UPLOAD_FOLDER_ID);
  }
  const folders = DriveApp.getFoldersByName(DEFAULT_UPLOAD_FOLDER_NAME);
  if (folders.hasNext()) {
    return folders.next();
  }
  return DriveApp.createFolder(DEFAULT_UPLOAD_FOLDER_NAME);
}

function sendNotificationEmail(data, fileUrl) {
  const subject = "New Quote Request: " + (data.fullName || "Client") + " (" + (data.serviceRequired || "Service") + ")";
  const lines = [
    "A new quote request was submitted on LingoCore:",
    "",
    "Full Name: " + (data.fullName || "-"),
    "Company / Organization: " + (data.company || "-"),
    "Business Email: " + (data.email || "-"),
    "Phone Number: " + (data.phone || "-"),
    "Service Required: " + (data.serviceRequired || "-"),
    "Language Pair: " + (data.sourceLanguage || "-") + " -> " + (data.targetLanguage || "-"),
    "Type of Project: " + (data.projectType || "-"),
    "Estimated Volume / Duration: " + (data.estimatedVolume || "-"),
    "Project Deadline: " + (data.projectDeadline || "-"),
    "Project Description: " + (data.projectDescription || "-"),
    "Uploaded File: " + (fileUrl || "None"),
  ];
  MailApp.sendEmail(NOTIFICATION_EMAIL, subject, lines.join("\n"));
}
