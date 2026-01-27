import { NextResponse } from 'next/server';

// Google Apps Script URL - Replace with your actual Google Apps Script Web App URL
const GOOGLE_SCRIPT_URL = process.env.GOOGLE_SCRIPT_URL || '';

export async function POST(req: Request) {
  try {
    const formData = await req.json();
    const { branch, currentSemester, applyingFor, otherSpecification, tentativeDates, emailAddress } = formData;

    // Validate required fields
    if (!branch || !currentSemester || !applyingFor || !tentativeDates || !emailAddress) {
      return NextResponse.json(
        { message: 'All required fields must be filled' },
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

    // Validate year
    const currentYear = new Date().getFullYear();
    const maxYear = currentYear + 6;
    const year = parseInt(currentSemester);
    if (isNaN(year) || year < currentYear || year > maxYear) {
      return NextResponse.json(
        { message: `Year must be between ${currentYear} and ${maxYear}` },
        { status: 400 }
      );
    }

    // If "others" is selected, otherSpecification is required
    if (applyingFor === 'others' && !otherSpecification?.trim()) {
      return NextResponse.json(
        { message: 'Please specify the program' },
        { status: 400 }
      );
    }

    // Prepare data for Google Sheets
    const payload = {
      action: 'step2',
      emailAddress: emailAddress.trim().toLowerCase(), // Use email to find the row
      data: {
        branch: branch.trim(),
        currentSemester: currentSemester.trim(),
        applyingFor: applyingFor.trim(),
        otherSpecification: otherSpecification?.trim() || '',
        tentativeDates: tentativeDates.trim(),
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
          throw new Error('Failed to update Google Sheets');
        }

        const result = await response.json();
        console.log('Step 2 saved to Google Sheets:', result);
      } catch (error) {
        console.error('Google Sheets error:', error);
        // Continue even if Google Sheets fails
      }
    } else {
      console.warn('GOOGLE_SCRIPT_URL not configured. Data would be saved:', payload);
    }

    return NextResponse.json(
      { 
        message: 'Step 2 saved successfully',
        emailAddress: emailAddress.trim().toLowerCase()
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      {
        message: 'Failed to save step 2',
        error: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}







