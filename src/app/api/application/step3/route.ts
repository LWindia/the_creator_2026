import { NextResponse } from 'next/server';

// Google Apps Script URL - Replace with your actual Google Apps Script Web App URL
const GOOGLE_SCRIPT_URL = process.env.GOOGLE_SCRIPT_URL || '';

export async function POST(req: Request) {
  try {
    const formData = await req.json();
    const { referenceName, source, query, emailAddress } = formData;

    // Validate required fields
    if (!source || !emailAddress) {
      return NextResponse.json(
        { message: 'Source and email are required' },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailAddress)) {
      return NextResponse.json(
        { message: 'Invalid email address' },
        { status: 400 }
      );
    }

    // Prepare data for Google Sheets
    const payload = {
      action: 'step3',
      emailAddress: emailAddress.trim().toLowerCase(), // Use email to find the row
      data: {
        referenceName: referenceName?.trim() || '',
        source: source.trim(),
        query: query?.trim() || '',
        status: 'completed',
        submittedAt: new Date().toISOString(),
      }
    };

    // Call Google Apps Script
    if (GOOGLE_SCRIPT_URL) {
      try {
        const response = await fetch(GOOGLE_SCRIPT_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(payload),
        });

        if (!response.ok) {
          throw new Error('Failed to update Google Sheets');
        }

        const result = await response.json();
        console.log('Step 3 saved to Google Sheets:', result);
      } catch (error) {
        console.error('Google Sheets error:', error);
        // Continue even if Google Sheets fails
      }
    } else {
      console.warn('GOOGLE_SCRIPT_URL not configured. Data would be saved:', payload);
    }

    return NextResponse.json(
      { 
        message: 'Application submitted successfully',
        emailAddress: emailAddress.trim().toLowerCase()
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      {
        message: 'Failed to submit application',
        error: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}







