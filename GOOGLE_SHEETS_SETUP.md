# Google Sheets Backend Setup for LingoCore Quote Form

Because LingoCore is a static website hosted on GitHub Pages, form submissions are sent directly to a **Google Apps Script Web App** that writes each request to a **Google Sheet** and saves any uploaded files to **Google Drive**.

## 1. Create the Google Sheet & Apps Script
1. Open [Google Sheets](https://sheets.google.com) and create a new spreadsheet (e.g., **LingoCore Quote Requests**).
2. In the top menu, click **Extensions → Apps Script**.
3. Replace the default code in `Code.gs` with the contents of [`google-apps-script/Code.gs`](google-apps-script/Code.gs).
4. *(Optional)* In `Code.gs`:
   - Set `NOTIFICATION_EMAIL` (e.g., `"info@lingocore.org"`) if you want an email alert on every submission.
   - Set `UPLOAD_FOLDER_ID` if you want uploaded files stored in a specific Google Drive folder (otherwise a folder named `LingoCore Quote Uploads` is created automatically).
5. Click **Save** (`Ctrl+S`).

## 2. Deploy as a Web App
1. Click **Deploy → New deployment**.
2. Click the gear icon next to **Select type** and choose **Web app**.
3. Set:
   - **Description**: `LingoCore Quote API`
   - **Execute as**: `Me`
   - **Who has access**: `Anyone`
4. Click **Deploy**, authorize the requested permissions (Sheets + Drive), and copy the **Web app URL** (`https://script.google.com/macros/s/.../exec`).

## 3. Connect the Website
1. For local development, create a `.env` file in the project root:
   ```env
   VITE_QUOTE_WEBHOOK_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
   ```
2. For GitHub Pages deployment (`.github/workflows/deploy.yml`), add `VITE_QUOTE_WEBHOOK_URL` as a GitHub Repository Variable or Secret and pass it to the `npm run build` step.
