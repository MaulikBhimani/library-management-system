import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function POST(request: NextRequest) {
  try {
    const { borrowId } = await request.json();

    await prisma.borrowings.update({
      where: { BorrowID: parseInt(borrowId) },
      data: {
        IsReturned: true,
        ReturnDate: new Date()
      },
    });

    return NextResponse.json({ success: true, message: 'Book returned successfully' });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to return book' }, { status: 500 });
  }
}
