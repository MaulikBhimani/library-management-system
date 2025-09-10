import { cookies } from 'next/headers';
import { PrismaClient } from '@prisma/client';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import ReturnButton from '@/app/ui/ReturnButton';

const prisma = new PrismaClient();

export default async function Dashboard() {
  const cookieStore = await cookies();
  const userId = cookieStore.get('userId')?.value;

  if (!userId) {
    redirect('/login');
  }

  const user = await prisma.users.findUnique({
    where: { UserId: parseInt(userId) },
    include: {
      user_types: true,
      patron: true
    }
  });

  if (!user) {
    redirect('/login');
  }

  // Check user role and show appropriate dashboard
  if (user.user_types.IsAdmin) {
    return <AdminDashboard />;
  } else if (user.user_types.IsStudent) {
    return <StudentDashboard userId={parseInt(userId)} />;
  } else {
    return <div>Role not supported</div>;
  }
}

// Admin Dashboard - Shows ALL users and ALL activity
async function AdminDashboard() {
  const totalBooks = await prisma.items.count();
  const totalUsers = await prisma.users.count();
  const borrowedBooks = await prisma.borrowings.count({
    where: { IsReturned: false }
  });
  
  // All users for admin view
  const allUsers = await prisma.users.findMany({
    include: {
      user_types: true,
      patron: {
        include: {
          item_tran: {
            include: { items: true }
          }
        }
      }
    }
  });

  // All borrow history for admin
  const allBorrowHistory = await prisma.borrowings.findMany({
    include: {
      book: true,
      user: true
    },
    orderBy: { BorrowID: 'desc' },
    take: 10
  });

  return (
    <div className="container py-4">
      <h2 className="fw-bold mb-4">🔧 Admin Dashboard</h2>
      
      {/* Admin Stats */}
      <div className="row mb-4">
        <div className="col-md-3 mb-3">
          <div className="card bg-primary text-white">
            <div className="card-body text-center">
              <h3>{totalBooks}</h3>
              <p className="mb-0">Total Books</p>
            </div>
          </div>
        </div>
        <div className="col-md-3 mb-3">
          <div className="card bg-success text-white">
            <div className="card-body text-center">
              <h3>{totalUsers}</h3>
              <p className="mb-0">Total Users</p>
            </div>
          </div>
        </div>
        <div className="col-md-3 mb-3">
          <div className="card bg-warning text-white">
            <div className="card-body text-center">
              <h3>{borrowedBooks}</h3>
              <p className="mb-0">Books Borrowed</p>
            </div>
          </div>
        </div>
        <div className="col-md-3 mb-3">
          <div className="card bg-info text-white">
            <div className="card-body text-center">
              <Link href="/admin/add" className="btn btn-light btn-sm">
                ➕ Add Book
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        {/* All Users */}
        <div className="col-md-6 mb-4">
          <div className="card">
            <div className="card-header">
              <h5>👥 All Users & Their Activity</h5>
            </div>
            <div className="card-body">
              <div className="table-responsive">
                <table className="table table-sm">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Role</th>
                      <th>Books Borrowed</th>
                    </tr>
                  </thead>
                  <tbody>
                    {allUsers.slice(0, 8).map((user) => (
                      <tr key={user.UserId}>
                        <td>{user.UserName}</td>
                        <td>
                          <span className={`badge ${user.user_types.IsAdmin ? 'bg-danger' : 'bg-primary'}`}>
                            {user.user_types.IsAdmin ? 'Admin' : 'Student'}
                          </span>
                        </td>
                        <td>{user.patron[0]?.item_tran?.length || 0}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Borrow Management */}
        <div className="col-md-12 mb-4">
          <div className="card">
            <div className="card-header">
              <h5>📚 Book Borrow Management</h5>
            </div>
            <div className="card-body">
              <div className="table-responsive">
                <table className="table table-sm">
                  <thead>
                    <tr>
                      <th>Book</th>
                      <th>Student</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {allBorrowHistory.map((record) => (
                      <tr key={record.BorrowID}>
                        <td>
                          <strong>{record.book.ItemTitle}</strong><br/>
                          <small className="text-muted">{record.book.ItemAuthor}</small>
                        </td>
                        <td>{record.user.UserName}</td>
                        <td>
                          <span className={`badge ${record.IsReturned ? 'bg-success' : 'bg-warning'}`}>
                            {record.IsReturned ? 'Returned' : 'Borrowed'}
                          </span>
                        </td>
                        <td>
                          {!record.IsReturned && (
                            <ReturnButton borrowId={record.BorrowID} />
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Student Dashboard - Shows ONLY their own data
async function StudentDashboard({ userId }: { userId: number }) {
  const user = await prisma.users.findUnique({
    where: { UserId: userId },
    include: {
      patron: true,
      user_types: true
    }
  });

  // Only this student's data
  const myBorrowedBooks = await prisma.borrowings.findMany({
    where: {
      UserID: userId,
      IsReturned: false
    },
    include: { book: true }
  });

  const  myBorrowHistory = await prisma.borrowings.findMany({
    where: {
      UserID: userId
    },
    include: { book: true },
    orderBy: { BorrowID: 'desc' },
    take: 5
  });

  const patron = user?.patron[0];
  const totalBorrowed = myBorrowHistory.length;
  const currentlyBorrowed = myBorrowedBooks.length;

  return (
    <div className="container py-4">
      <h2 className="fw-bold mb-4">📊 My Personal Dashboard</h2>
      <p className="text-muted">Welcome back, {user?.UserName}! This is your private dashboard.</p>

      {/* Student Stats - Only their own */}
      <div className="row mb-4">
        <div className="col-md-3 mb-3">
          <div className="card bg-primary text-white">
            <div className="card-body text-center">
              <h3>{currentlyBorrowed}</h3>
              <p className="mb-0">Currently Reading</p>
            </div>
          </div>
        </div>
        <div className="col-md-3 mb-3">
          <div className="card bg-success text-white">
            <div className="card-body text-center">
              <h3>{totalBorrowed - currentlyBorrowed}</h3>
              <p className="mb-0">Books Completed</p>
            </div>
          </div>
        </div>
        <div className="col-md-3 mb-3">
          <div className="card bg-info text-white">
            <div className="card-body text-center">
              <h3>{patron?.PatronSemester || 'N/A'}</h3>
              <p className="mb-0">My Semester</p>
            </div>
          </div>
        </div>
        <div className="col-md-3 mb-3">
          <div className="card bg-warning text-white">
            <div className="card-body text-center">
              <Link href="/" className="btn btn-light btn-sm">
                🔍 Browse Books
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        {/* My Current Books Only */}
        <div className="col-md-6 mb-4">
          <div className="card">
            <div className="card-header">
              <h5>📖 My Current Books</h5>
            </div>
            <div className="card-body">
              {myBorrowedBooks.length === 0 ? (
                <p className="text-muted">You have no books currently borrowed.</p>
              ) : (
                myBorrowedBooks.map((borrow) => (
                  <div key={borrow.BorrowID} className="d-flex justify-content-between align-items-center mb-2 p-2 border-bottom">
                    <div>
                      <h6 className="mb-1">{borrow.book.ItemTitle}</h6>
                      <small className="text-muted">{borrow.book.ItemAuthor}</small>
                    </div>
                    <Link href={`/Book/${borrow.book.ItemId}`} className="btn btn-sm btn-outline-primary">
                      View
                    </Link>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* My History Only */}
        <div className="col-md-6 mb-4">
          <div className="card">
            <div className="card-header">
              <h5>📚 My Reading History</h5>
            </div>
            <div className="card-body">
              {myBorrowHistory.length === 0 ? (
                <p className="text-muted">You haven't borrowed any books yet.</p>
              ) : (
                myBorrowHistory.map((record) => (
                  <div key={record.BorrowID} className="d-flex justify-content-between align-items-center mb-2 p-2 border-bottom">
                    <div>
                      <h6 className="mb-1">{record.book.ItemTitle}</h6>
                      <small className="text-muted">{record.book.ItemAuthor}</small>
                    </div>
                    <span className={`badge ${record.IsReturned ? 'bg-success' : 'bg-warning'}`}>
                      {record.IsReturned ? 'Returned' : 'Reading'}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
