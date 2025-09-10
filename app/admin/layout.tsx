import Link from 'next/link';
import { cookies } from 'next/headers';
import { PrismaClient } from '@prisma/client';
import { redirect } from 'next/navigation';

const prisma = new PrismaClient();

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const userId = cookieStore.get('userId')?.value;

  if (!userId) {
    redirect('/login');
  }

  const user = await prisma.users.findUnique({
    where: { UserId: parseInt(userId) },
    include: { user_types: true }
  });

  if (!user || !user.user_types.IsAdmin) {
    redirect('/dashboard');
  }

  return (
    <div className="container-fluid">
      <div className="row">
        {/* Sidebar */}
        <div className="col-md-3 col-lg-2 bg-light sidebar p-3">
          <h5 className="mb-4">🔧 Admin Panel</h5>
          <nav className="nav flex-column">
            <Link href="/admin" className="nav-link">
              📊 Dashboard
            </Link>
            <Link href="/admin/books" className="nav-link">
              📚 Manage Books
            </Link>
            <Link href="/admin/borrowings" className="nav-link">
              📋 Borrow History
            </Link>
            <Link href="/admin/users" className="nav-link">
              👥 Manage Users
            </Link>
            <Link href="/admin/add" className="nav-link">
              ➕ Add Book
            </Link>
            <hr />
            <Link href="/" className="nav-link text-primary">
              ← Back to Home 
            </Link>
          </nav>
        </div>

        {/* Main Content */}
        <div className="col-md-9 col-lg-10 p-4">
          {children}
        </div>
      </div>
    </div>
  );
}
