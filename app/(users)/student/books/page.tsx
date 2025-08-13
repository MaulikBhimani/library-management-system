import Link from 'next/link';
import { PrismaClient } from '@/app/generated/prisma';

const prisma = new PrismaClient();

export default async function BorrowedBooks() {
  const patronId = 1; // ✅ Replace with session-based PatronID
  const borrowedBooks = await prisma.item_tran.findMany({
    where: { BorrowedBy: patronId },
    include: { items: true },
  });

  return (
    <div className="container py-4">
      <h2 className="fw-bold mb-4">📖 My Borrowed Books</h2>
      {borrowedBooks.length === 0 ? (
        <p>No borrowed books yet.</p>
      ) : (
        <div className="row">
          {borrowedBooks.map((book) => (
            <div key={book.ItemTranID} className="col-md-4 mb-3">
              <div className="card shadow-sm">
                <div className="card-body">
                  <h5>{book.items.ItemTitle}</h5>
                  <p>{book.items.ItemAuthor}</p>
                  <Link href={`/student/return/${book.ItemTranID}`} className="btn btn-danger w-100">
                    Return
                  </Link><hr/>
                  <Link href="/" className="btn btn-primary w-100">
                    Home
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
