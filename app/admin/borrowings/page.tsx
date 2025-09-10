import { PrismaClient } from '@prisma/client';
import ReturnButton from '@/app/ui/ReturnButton';

const prisma = new PrismaClient();

export default async function AdminBorrowings() {
  const borrowings = await prisma.borrowings.findMany({
    include: {
      book: true,
      user: true
    },
    orderBy: { BorrowDate: 'desc' }
  });

  const activeBorrowings = borrowings.filter(b => !b.IsReturned);
  const returnedBorrowings = borrowings.filter(b => b.IsReturned);

  return (
    <div>
      <h2 className="mb-4">📋 Borrowing Management</h2>

      {/* Active Borrowings */}
      <div className="card mb-4">
        <div className="card-header bg-warning">
          <h5 className="mb-0">🔄 Active Borrowings ({activeBorrowings.length})</h5>
        </div>
        <div className="card-body">
          {activeBorrowings.length === 0 ? (
            <p className="text-muted">No active borrowings</p>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover">
                <thead>
                  <tr>
                    <th>Book</th>
                    <th>Student</th>
                    <th>Borrow Date</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {activeBorrowings.map((borrow) => (
                    <tr key={borrow.BorrowID}>
                      <td>
                        <div className="d-flex align-items-center">
                          <img
                            src={borrow.book.ItemPicture || 'https://placehold.co/30x40'}
                            alt={borrow.book.ItemTitle}
                            className="me-2"
                            style={{ width: '30px', height: '40px', objectFit: 'cover' }}
                          />
                          <div>
                            <strong>{borrow.book.ItemTitle}</strong>
                            <br />
                            <small className="text-muted">{borrow.book.ItemAuthor}</small>
                          </div>
                        </div>
                      </td>
                      <td>{borrow.user.UserName}</td>
                      <td>{new Date(borrow.BorrowDate).toLocaleDateString()}</td>
                      <td>
                        <ReturnButton borrowId={borrow.BorrowID} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Returned Books History */}
      <div className="card">
        <div className="card-header bg-success text-white">
          <h5 className="mb-0">✅ Returned Books History ({returnedBorrowings.length})</h5>
        </div>
        <div className="card-body">
          {returnedBorrowings.length === 0 ? (
            <p className="text-muted">No returned books yet</p>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover">
                <thead>
                  <tr>
                    <th>Book</th>
                    <th>Student</th>
                    <th>Borrow Date</th>
                    <th>Return Date</th>
                    <th>Duration</th>
                  </tr>
                </thead>
                <tbody>
                  {returnedBorrowings.slice(0, 20).map((borrow) => {
                    const borrowDate = new Date(borrow.BorrowDate);
                    const returnDate = new Date(borrow.ReturnDate!);
                    const duration = Math.ceil((returnDate.getTime() - borrowDate.getTime()) / (1000 * 60 * 60 * 24));

                    return (
                      <tr key={borrow.BorrowID}>
                        <td>
                          <div className="d-flex align-items-center">
                            <img
                              src={borrow.book.ItemPicture || 'https://placehold.co/30x40'}
                              alt={borrow.book.ItemTitle}
                              className="me-2"
                              style={{ width: '30px', height: '40px', objectFit: 'cover' }}
                            />
                            <div>
                              <strong>{borrow.book.ItemTitle}</strong>
                              <br />
                              <small className="text-muted">{borrow.book.ItemAuthor}</small>
                            </div>
                          </div>
                        </td>
                        <td>{borrow.user.UserName}</td>
                        <td>{borrowDate.toLocaleDateString()}</td>
                        <td>{returnDate.toLocaleDateString()}</td>
                        <td>
                          <span className={`badge ${duration <= 7 ? 'bg-success' : duration <= 14 ? 'bg-warning' : 'bg-danger'}`}>
                            {duration} days
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
