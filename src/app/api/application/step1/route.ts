import { NextResponse } from 'next/server';

// Google Apps Script URL - Replace with your actual Google Apps Script Web App URL
const GOOGLE_SCRIPT_URL = process.env.GOOGLE_SCRIPT_URL || '';

export async function POST(req: Request) {
  try {
    const formData = await req.json();
    const { fullName, whatsappNo, emailAddress, collegeName } = formData;

    // Validate required fields
    if (!fullName || !whatsappNo || !emailAddress || !collegeName) {
      return NextResponse.json(
        { message: 'All fields are required' },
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

    // Validate WhatsApp number
    if (!/^[0-9]{10}$/.test(whatsappNo)) {
      return NextResponse.json(
        { message: 'WhatsApp number must be 10 digits' },
        { status: 400 }
      );
    }

    // Prepare data for Google Sheets
    const payload = {
      action: 'step1',
      data: {
        fullName: fullName.trim(),
        whatsappNo: whatsappNo.trim(),
        emailAddress: emailAddress.trim().toLowerCase(),
        collegeName: collegeName.trim(),
        timestamp: new Date().toISOString(),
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
          throw new Error('Failed to save to Google Sheets');
        }

        const result = await response.json();
        console.log('Step 1 saved to Google Sheets:', result);
      } catch (error) {
        console.error('Google Sheets error:', error);
        // Continue even if Google Sheets fails - you can handle this differently
        // For now, we'll still return success to allow the form to proceed
      }
    } else {
      console.warn('GOOGLE_SCRIPT_URL not configured. Data would be saved:', payload);
    }

    return NextResponse.json(
      { 
        message: 'Step 1 saved successfully',
        emailAddress: emailAddress.trim().toLowerCase() // Return email for tracking
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      {
        message: 'Failed to save step 1',
        error: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}







