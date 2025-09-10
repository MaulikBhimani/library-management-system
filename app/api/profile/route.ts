import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function PUT(request: NextRequest) {
  try {
    const cookieStore = await cookies();
    const userId = cookieStore.get('userId')?.value;

    if (!userId) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const data = await request.json();

    // Update user name
    await prisma.users.update({
      where: { UserId: parseInt(userId) },
      data: { UserName: data.userName }
    });

    // Update or create patron info
    const existingPatron = await prisma.patron.findFirst({
      where: { UserID: parseInt(userId) }
    });

    if (existingPatron) {
      await prisma.patron.update({
        where: { PatronID: existingPatron.PatronID },
        data: {
          PatronFirstName: data.firstName,
          PatronMiddleName: data.middleName,
          PatronLastName: data.lastName,
          PatronDepartment: data.department,
          PatronSemester: data.semester,
          PatronRollNo: data.rollNo
        }
      });
    } else {
      await prisma.patron.create({
        data: {
          PatronFirstName: data.firstName,
          PatronMiddleName: data.middleName,
          PatronLastName: data.lastName,
          PatronDepartment: data.department,
          PatronSemester: data.semester,
          PatronRollNo: data.rollNo,
          PatronEnrollmentNumber: `ENR${Date.now()}`,
          PatronImage: '',
          UserID: parseInt(userId)
        }
      });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update profile' }, { status: 500 });
  }
}
