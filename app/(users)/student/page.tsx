// import Link from 'next/link';
// import { PrismaClient } from '@/app/generated/prisma';

// const prisma = new PrismaClient();

// export default async function StudentDashboard() {
//   const availableBooks = await prisma.item_tran.findMany({
//     where: { IsAvailable: true, IsVisible: true },
//     include: { items: true },
//   });

//   return (
//     <div className="container py-4">
//       <h2 className="fw-bold mb-4">📚 Student Dashboard</h2>
//       <div className="mb-4">
//         <Link href="/student/books" className="btn btn-primary me-2">My Borrowed Books</Link>
//         <Link href="/student/profile" className="btn btn-secondary">Profile</Link>
//       </div>

//       <h4 className="mb-3">Available Books</h4>
//       <div className="row">
//         {availableBooks.map((book) => (
//           <div key={book.ItemTranID} className="col-md-4 mb-3">
//             <div className="card shadow-sm">
//               <div className="card-body">
//                 <h5>{book.items.ItemTitle}</h5>
//                 <p>{book.items.ItemAuthor}</p>
//                 <p><strong>Type:</strong> {book.items.ItemType}</p>
//                 <p><strong>Price:</strong> ₹{book.items.ItemPrice}</p>
//                 <Link href={`/student/borrow/${book.ItemTranID}`} className="btn btn-success w-100">Borrow</Link>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

import Link from 'next/link';
import { PrismaClient } from '@/app/generated/prisma';

const prisma = new PrismaClient();

export default async function StudentDashboard() {
  // Get books grouped by ItemID with available count
  const availableBooks = await prisma.items.findMany({
    include: {
      item_tran: {
        where: { IsAvailable: true, IsVisible: true },
      },
    },
  });

  return (
    <div className="container py-4">
      <h2 className="fw-bold mb-4">📚 Student Dashboard</h2>
      <div className="mb-4">
        <Link href="/student/books" className="btn btn-primary me-2">
          My Borrowed Books
        </Link>
        <Link href="/student/profile" className="btn btn-secondary">
          Profile
        </Link>
      </div>

      <h4 className="mb-3">Available Books</h4>
      <div className="row">
        {availableBooks.map((book) => {
          const availableCount = book.item_tran.length; // count of available copies
          return (
            <div key={book.ItemId} className="col-md-4 mb-3">
              <div className="card shadow-sm">
                <div className="card-body">
                  <h5>{book.ItemTitle}</h5>
                  <p>{book.ItemAuthor}</p>
                  <p><strong>Type:</strong> {book.ItemType}</p>
                  <p><strong>Price:</strong> ₹{book.ItemPrice}</p>

                  <div className="d-flex justify-content-between align-items-center">
                    <Link
                      href={`/student/borrow/${book.ItemId}`}
                      className="btn btn-success flex-grow-1 me-2"
                    >
                      Borrow
                    </Link>
                    <span className="badge bg-info text-dark">
                      {availableCount} Available
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}



// import Link from 'next/link';
// import { PrismaClient } from '@/app/generated/prisma';

// const prisma = new PrismaClient();

// export default async function StudentDashboard() {
//   const books = await prisma.items.findMany({
//     include: {
//       item_tran: true, // Get all copies for availability check
//     },
//   });

//   return (
//     <div className="container py-4">
//       <h2 className="fw-bold mb-4">📚 Student Dashboard</h2>
//       <div className="mb-4">
//         <Link href="/student/books" className="btn btn-primary me-2">
//           My Borrowed Books
//         </Link>
//         <Link href="/student/profile" className="btn btn-secondary">
//           Profile
//         </Link>
//       </div>

//       <h4 className="mb-3">Available Books</h4>
//       <div className="row">
//         {books.map((book) => {
//           const totalCopies = book.item_tran.length;
//           const availableCopies = book.item_tran.filter((t) => t.IsAvailable).length;

//           return (
//             <div key={book.ItemId} className="col-md-4 mb-3">
//               <div className="card shadow-sm">
//                 <div className="card-body">
//                   <h5>{book.ItemTitle}</h5>
//                   <p>{book.ItemAuthor}</p>
//                   <p><strong>Type:</strong> {book.ItemType}</p>
//                   <p><strong>Price:</strong> ₹{book.ItemPrice}</p>

//                   {availableCopies > 0 ? (
//                     <p className="text-success">
//                       ✔ Available ({availableCopies}/{totalCopies})
//                     </p>
//                   ) : (
//                     <p className="text-danger">❌ Not Available</p>
//                   )}

//                   {availableCopies > 0 ? (
//                     <Link
//                       href={`/student/borrow/${book.ItemId}`}
//                       className="btn btn-success w-100"
//                     >
//                       Borrow
//                     </Link>
//                   ) : (
//                     <button disabled className="btn btn-secondary w-100">
//                       Not Available
//                     </button>
//                   )}
//                 </div>
//               </div>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// }
