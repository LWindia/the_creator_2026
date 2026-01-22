import { NextResponse } from 'next/server';

// Validation helpers
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\d{10}$/;

function validateEmail(value: unknown): value is string {
  return typeof value === 'string' && EMAIL_REGEX.test(value.trim()) && value.length <= 254;
}

function validatePhone(value: unknown): value is string {
  return typeof value === 'string' && PHONE_REGEX.test(value.replace(/\s/g, ''));
}

function validateRequiredString(value: unknown, maxLen: number): value is string {
  return typeof value === 'string' && value.trim().length >= 1 && value.length <= maxLen;
}

/**
 * POST /api/contact
 * Handles both:
 * 1) Download Brochure form (Project.tsx) - body includes course
 * 2) Lets Talk / Query form (Query.tsx) - body has no course
 * Both are sent to a single Google Sheet via Apps Script.
 * Env: GOOGLE_SCRIPT_URL_QUERY, SPREADSHEET_ID_QUERY
 */
export async function POST(request: Request) {
  try {
    const scriptUrl = process.env.GOOGLE_SCRIPT_URL_QUERY;
    const spreadsheetId = process.env.SPREADSHEET_ID_QUERY;

    if (!scriptUrl || !scriptUrl.trim()) {
      console.error('[contact] GOOGLE_SCRIPT_URL_QUERY is not set');
      return NextResponse.json(
        { success: false, message: 'Server configuration error: GOOGLE_SCRIPT_URL_QUERY is missing.' },
        { status: 500 }
      );
    }

    if (!spreadsheetId || !spreadsheetId.trim()) {
      console.error('[contact] SPREADSHEET_ID_QUERY is not set');
      return NextResponse.json(
        { success: false, message: 'Server configuration error: SPREADSHEET_ID_QUERY is missing.' },
        { status: 500 }
      );
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { success: false, message: 'Invalid JSON in request body.' },
        { status: 400 }
      );
    }

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return NextResponse.json(
        { success: false, message: 'Request body must be a JSON object.' },
        { status: 400 }
      );
    }

    const b = body as Record<string, unknown>;
    const fullName = b.fullName;
    const email = b.email;
    const phone = b.phone;
    const college = b.college;
    const query = b.query;
    const course = b.course;

    if (!validateRequiredString(fullName, 200)) {
      return NextResponse.json(
        { success: false, message: 'Please enter your full name.' },
        { status: 400 }
      );
    }

    if (!validateEmail(email)) {
      return NextResponse.json(
        { success: false, message: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    if (!validatePhone(phone)) {
      return NextResponse.json(
        { success: false, message: 'Please enter a valid 10-digit phone number.' },
        { status: 400 }
      );
    }

    if (!validateRequiredString(college, 300)) {
      return NextResponse.json(
        { success: false, message: 'Please enter your college name.' },
        { status: 400 }
      );
    }

    if (!validateRequiredString(query, 5000)) {
      return NextResponse.json(
        { success: false, message: 'Please enter your query.' },
        { status: 400 }
      );
    }

    const courseStr =
      course != null && typeof course === 'string' && course.trim().length > 0
        ? course.trim().slice(0, 500)
        : '';

    const source = courseStr ? 'Brochure' : 'Lets Talk';

    const payload = {
      spreadsheetId: spreadsheetId.trim(),
      source,
      fullName: (fullName as string).trim(),
      email: (email as string).trim().toLowerCase(),
      phone: (phone as string).replace(/\s/g, ''),
      college: (college as string).trim(),
      query: (query as string).trim(),
      course: courseStr,
    };

    const res = await fetch(scriptUrl.trim(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const text = await res.text();
    let json: { success?: boolean; error?: string } = {};
    try {
      json = text ? JSON.parse(text) : {};
    } catch {
      // ignore
    }

    if (!res.ok) {
      console.error('[contact] Apps Script HTTP error:', res.status, text);
      return NextResponse.json(
        { success: false, message: json.error || 'Failed to save your submission. Please try again.' },
        { status: 500 }
      );
    }

    if (json.success === false) {
      return NextResponse.json(
        { success: false, message: json.error || 'Failed to save your submission. Please try again.' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { success: true, message: 'Submitted successfully.' },
      { status: 200 }
    );
  } catch (err) {
    console.error('[contact] Unexpected error:', err);
    return NextResponse.json(
      { success: false, message: 'An unexpected error occurred. Please try again.' },
      { status: 500 }
    );
  }
}
