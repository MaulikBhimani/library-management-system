import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function POST(request: NextRequest) {
  try {
    const cookieStore = await cookies();
    const userId = cookieStore.get('userId')?.value;

    if (!userId) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const { bookId } = await request.json();
    
    // Check if book exists and get current borrowed count
    const book = await prisma.items.findUnique({
      where: { ItemId: parseInt(bookId) },
      include: {
        borrowings: {
          where: { IsReturned: false }
        }
      }
    });

    if (!book) {
      return NextResponse.json({ error: 'Book not found' }, { status: 400 });
    }

    const totalCopies = parseInt(book.ItemQuantity);
    const borrowedCount = book.borrowings.length;
    const availableCopies = totalCopies - borrowedCount;

    if (availableCopies <= 0) {
      return NextResponse.json({ error: 'No copies available' }, { status: 400 });
    }

    // Create borrowing record
    await prisma.borrowings.create({
      data: {
        BookID: parseInt(bookId),
        UserID: parseInt(userId),
        IsReturned: false
      }
    });

    return NextResponse.json({ success: true, message: 'Book borrowed successfully' });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to borrow book' }, { status: 500 });
  }
}
