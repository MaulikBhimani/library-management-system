import { PrismaClient } from '@prisma/client';
import Link from 'next/link';
import DeleteBookButton from '@/app/ui/DeleteBookButton';

const prisma = new PrismaClient();

export default async function AdminBooks() {
  const books = await prisma.items.findMany({
    include: {
      borrowings: {
        where: { IsReturned: false }
      }
    },
    orderBy: { ItemId: 'desc' }
  });

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>📚 Manage Books</h2>
        <Link href="/admin/add" className="btn btn-primary">
          ➕ Add New Book
        </Link>
      </div>

      <div className="card">
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-hover">
              <thead className="table-light">
                <tr>
                  <th>ID</th>
                  <th>Book Details</th>
                  <th>Author</th>
                  <th>Type</th>
                  <th>Price</th>
                  <th>Copies</th>
                  <th>Available</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {books.map((book) => {
                  const totalCopies = parseInt(book.ItemQuantity);
                  const borrowedCount = book.borrowings.length;
                  const availableCopies = totalCopies - borrowedCount;

                  return (
                    <tr key={book.ItemId}>
                      <td>{book.ItemId}</td>
                      <td>
                        <div className="d-flex align-items-center">
                          <img
                            src={book.ItemPicture || 'https://placehold.co/40x60'}
                            alt={book.ItemTitle}
                            className="me-2"
                            style={{ width: '40px', height: '60px', objectFit: 'cover' }}
                          />
                          <div>
                            <strong>{book.ItemTitle}</strong>
                            <br />
                            <small className="text-muted">{book.ItemDescription}</small>
                          </div>
                        </div>
                      </td>
                      <td>{book.ItemAuthor}</td>
                      <td>
                        <span className="badge bg-secondary">{book.ItemType}</span>
                      </td>
                      <td>₹{book.ItemPrice}</td>
                      <td>{totalCopies}</td>
                      <td>
                        <span className={`badge ${availableCopies > 0 ? 'bg-success' : 'bg-danger'}`}>
                          {availableCopies}/{totalCopies}
                        </span>
                      </td>
                      <td>
                        <div className="btn-group btn-group-sm">
                          <Link
                            href={`/Book/${book.ItemId}`}
                            className="btn btn-outline-info"
                            title="View"
                          >
                            👁️
                          </Link>
                          <Link
                            href={`/admin/edit/${book.ItemId}`}
                            className="btn btn-outline-warning"
                            title="Edit"
                          >
                            ✏️
                          </Link>
                          <DeleteBookButton bookId={book.ItemId} />
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
