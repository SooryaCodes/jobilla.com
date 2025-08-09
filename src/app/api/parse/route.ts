import { NextRequest, NextResponse } from 'next/server';
import { readFile } from 'fs/promises';
import { existsSync } from 'fs';
import path from 'path';
import { parseResume } from '@/lib/parseResume';

const UPLOAD_DIR = path.join(process.cwd(), 'uploads');

export async function POST(request: NextRequest) {
  try {
    const { fileId, fileName } = await request.json();

    if (!fileId || !fileName) {
      return NextResponse.json(
        { success: false, error: 'File ID and file name required' },
        { status: 400 }
      );
    }

    // Determine file extension
    const fileExtension = path.extname(fileName).toLowerCase();
    if (!['.pdf', '.docx'].includes(fileExtension)) {
      return NextResponse.json(
        { success: false, error: 'Unsupported file type' },
        { status: 400 }
      );
    }

    // Construct file path
    const filePath = path.join(UPLOAD_DIR, `${fileId}${fileExtension}`);

    // Check if file exists
    if (!existsSync(filePath)) {
      return NextResponse.json(
        { success: false, error: 'File not found' },
        { status: 404 }
      );
    }

    // Read file buffer
    const fileBuffer = await readFile(filePath);

    // Parse resume
    const parseResult = await parseResume(fileBuffer, fileName);

    if (!parseResult.success) {
      return NextResponse.json({
        success: false,
        error: parseResult.error,
        warnings: parseResult.warnings || [],
        confidence: parseResult.confidence
      }, { status: 400 });
    }

    // Return parsed data
    return NextResponse.json({
      success: true,
      data: parseResult.data,
      warnings: parseResult.warnings || [],
      confidence: parseResult.confidence,
      fileInfo: {
        fileId,
        fileName,
        fileSize: fileBuffer.length
      }
    });

  } catch (error) {
    console.error('Parse error:', error);
    
    return NextResponse.json(
      { 
        success: false, 
        error: 'Parsing failed. Please ensure your resume has clear sections and readable text.' 
      },
      { status: 500 }
    );
  }
}

// Optional: GET route for checking parse status
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const fileId = searchParams.get('fileId');

  if (!fileId) {
    return NextResponse.json(
      { success: false, error: 'File ID required' },
      { status: 400 }
    );
  }

  // This could be enhanced to check parsing status from a database
  // For now, just return a simple status
  return NextResponse.json({
    success: true,
    status: 'ready_for_parsing',
    fileId
  });
}
