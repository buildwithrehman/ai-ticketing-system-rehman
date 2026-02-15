import { NextRequest, NextResponse } from 'next/server';
import { classifyTicket } from '@/lib/ticketClassifier';
import { detectDuplicates } from '@/lib/duplicateDetector';
import { generateTicketId } from '@/lib/utils';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, description } = body;
    
    // Validation
    if (!title || title.trim().length < 5) {
      return NextResponse.json(
        { error: 'Title must be at least 5 characters' },
        { status: 400 }
      );
    }
    
    if (!description || description.trim().length < 20) {
      return NextResponse.json(
        { error: 'Description must be at least 20 characters' },
        { status: 400 }
      );
    }
    
    // Generate ticket ID
    const ticketId = generateTicketId();
    
    console.log('Analyzing ticket:', ticketId);
    
    // Run AI classification and duplicate detection in parallel
    const [classification, duplicateCheck] = await Promise.all([
      classifyTicket(title, description),
      detectDuplicates(title, description)
    ]);
    
    console.log('Classification complete:', classification);
    
    // Return combined results
    return NextResponse.json({
      success: true,
      ticket_id: ticketId,
      classification,
      duplicate_check: duplicateCheck,
      analyzed_at: new Date().toISOString()
    }, { status: 200 });
    
  } catch (error: any) {
    console.error('Ticket analysis error:', error);
    
    return NextResponse.json({
      success: false,
      error: error.message || 'Failed to analyze ticket'
    }, { status: 500 });
  }
}
