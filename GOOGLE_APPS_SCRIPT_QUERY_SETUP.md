# Google Apps Script Setup for Query + Brochure Forms

**Production-ready setup**: Both **Lets Talk (Query)** and **Download Brochure** forms submit to a **single Google Sheet** via this Apps Script. The Sheet ID is configured in `.env.local` and passed from your Next.js app.

---

## 1. Environment variables (.env.local)

Add these to your project root `.env.local`:

```env
# Query & Brochure forms → single Google Sheet (do NOT use GOOGLE_SCRIPT_URL / SPREADSHEET_ID; those are for the Application Form)
GOOGLE_SCRIPT_URL_QUERY=https://script.google.com/macros/s/XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX/exec
SPREADSHEET_ID_QUERY=your_google_sheet_id_here
```

- **GOOGLE_SCRIPT_URL_QUERY**: Web App URL of the Apps Script (you get this after deploying, step 4).
- **SPREADSHEET_ID_QUERY**: The Google Sheet ID where both forms’ rows will be appended.
  - From the sheet URL: `https://docs.google.com/spreadsheets/d/SPREADSHEET_ID_QUERY/edit`
  - It’s the long string between `/d/` and `/edit`.

---

## 2. Create the Google Sheet

1. Create a new Google Sheet (or use an existing one).
2. Copy the **Sheet ID** from the URL into `SPREADSHEET_ID_QUERY` in `.env.local`.
3. The script will create the header row on first use. You can also add it yourself in the **first sheet** (first tab):

| Timestamp | Source | Full Name | Email | Phone | College | Query | Course |
|-----------|--------|-----------|-------|-------|---------|-------|--------|
| (auto)    | Brochure / Lets Talk | ... | ... | ... | ... | ... | only for Brochure |

- **Source**: `Brochure` for Download Brochure, `Lets Talk` for the Query form.
- **Course**: Filled only for Brochure (project title); empty for Lets Talk.

---

## 3. Create the Google Apps Script

1. Go to [script.google.com](https://script.google.com).
2. **New project**.
3. Delete the default code and paste the script below.

---

## 4. Apps Script code (paste as-is)

```javascript
/**
 * PRODUCTION-READY Google Apps Script for Query + Brochure forms
 *
 * - Receives: spreadsheetId, source, fullName, email, phone, college, query, course
 * - Appends one row to the first sheet of the given spreadsheet.
 * - Sheet ID is passed from Next.js (SPREADSHEET_ID_QUERY); no hardcoded ID.
 */

function doPost(e) {
  return handleRequest(e);
}

function doGet(e) {
  return createJsonOutput({ success: false, error: 'Use POST to submit form data.' });
}

function createJsonOutput(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function handleRequest(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return createJsonOutput({ success: false, error: 'Invalid request: No data received.' });
    }

    var data;
    try {
      data = JSON.parse(e.postData.contents);
    } catch (err) {
      return createJsonOutput({ success: false, error: 'Invalid JSON: ' + err.toString() });
    }

    var spreadsheetId = data.spreadsheetId;
    if (!spreadsheetId || typeof spreadsheetId !== 'string' || spreadsheetId.trim() === '') {
      return createJsonOutput({ success: false, error: 'Missing or empty spreadsheetId.' });
    }

    var required = ['fullName', 'email', 'phone', 'college', 'query'];
    for (var i = 0; i < required.length; i++) {
      var key = required[i];
      var val = data[key];
      if (val == null || (typeof val === 'string' && val.trim() === '')) {
        return createJsonOutput({ success: false, error: 'Missing or empty: ' + key });
      }
    }

    var source = (data.source && typeof data.source === 'string') ? data.source.trim() : 'Unknown';
    var course = (data.course && typeof data.course === 'string') ? data.course.trim() : '';

    var ss;
    try {
      ss = SpreadsheetApp.openById(spreadsheetId.trim());
    } catch (err) {
      return createJsonOutput({
        success: false,
        error: 'Could not open spreadsheet. Check SPREADSHEET_ID_QUERY and sharing (edit access for your script account).'
      });
    }

    var sheet = ss.getSheets()[0];
    if (!sheet) {
      return createJsonOutput({ success: false, error: 'Spreadsheet has no sheets.' });
    }

    // Ensure header row
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'Timestamp', 'Source', 'Full Name', 'Email', 'Phone', 'College', 'Query', 'Course'
      ]);
    }

    var row = [
      new Date(),
      source,
      String(data.fullName).trim(),
      String(data.email).trim().toLowerCase(),
      String(data.phone).replace(/\s/g, ''),
      String(data.college).trim(),
      String(data.query).trim(),
      course
    ];

    sheet.appendRow(row);

    return createJsonOutput({ success: true });
  } catch (err) {
    return createJsonOutput({ success: false, error: 'Server error: ' + err.toString() });
  }
}
```

---

## 5. Deploy as Web App

1. In the Apps Script editor: **Deploy** → **New deployment**.
2. Type: **Web app**.
3. **Description**: e.g. `Query and Brochure forms`.
4. **Execute as**: **Me** (your Google account).
5. **Who has access**: **Anyone** (so your Next.js server can POST).
6. Click **Deploy**.
7. Copy the **Web app URL** (ends with `/exec`).
8. Put it in `.env.local` as `GOOGLE_SCRIPT_URL_QUERY`.
9. Restart your Next.js dev server after changing `.env.local`.

---

## 6. Sheet structure (reference)

The script appends one row per submission:

| Column     | Example / Notes                          |
|------------|------------------------------------------|
| Timestamp  | 2025-01-15 10:30:00                      |
| Source     | `Brochure` or `Lets Talk`                |
| Full Name  | From form                                |
| Email      | From form                                |
| Phone      | 10 digits                                |
| College    | From form                                |
| Query      | From form                                |
| Course     | Project title (Brochure only); empty for Lets Talk |

---

## 7. Quick checks

- **Both forms** in your app POST to `/api/contact` with:
  - `fullName`, `email`, `phone`, `college`, `query`
  - Brochure form also sends `course` (project title).
- `.env.local` has:
  - `GOOGLE_SCRIPT_URL_QUERY` = Web App URL
  - `SPREADSHEET_ID_QUERY` = Sheet ID
- The Sheet’s **first tab** is used; headers are created on first run if the sheet is empty.
- The Google account that runs the script must have **edit access** to the Sheet.

---

## 8. Troubleshooting

| Issue | What to check |
|-------|----------------|
| `GOOGLE_SCRIPT_URL_QUERY is missing` | Add it to `.env.local` and restart the dev server. |
| `SPREADSHEET_ID_QUERY is missing` | Add the Sheet ID from the sheet URL to `.env.local`. |
| `Could not open spreadsheet` | Sheet ID correct; script’s Google account has edit access to the Sheet. |
| `Invalid JSON` | Only POST JSON with `Content-Type: application/json` from `/api/contact`. |
| `Missing or empty: fullName` (or similar) | `/api/contact` validates these; ensure the forms send the same field names. |

---

## 9. Summary

- **Query form (Lets Talk)** and **Brochure form** both use `/api/contact`.
- `/api/contact` validates input and forwards to `GOOGLE_SCRIPT_URL_QUERY` with `SPREADSHEET_ID_QUERY`.
- The Apps Script appends one row per submission to the given sheet; **Source** and **Course** distinguish Brochure vs Lets Talk.






