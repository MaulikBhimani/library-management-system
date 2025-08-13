import React from "react";
import { PrismaClient } from "../../generated/prisma";
import Link from "next/link";

async function BookDeta({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const prisma = new PrismaClient();
  const data = await prisma.items.findUnique({
    where: { ItemId: parseInt(id) },
  });

  return (
    <>
      <div className="container py-4">
        <div className="row g-4">
          <div className="col-12 col-md-4 text-center position-relative">
            <img
              src="https://placehold.co/200x300"
              alt="Book Cover"
              className="img-fluid rounded shadow-sm"
            />
          </div>

          <div className="col-12 col-md-8">
            <h2 className="fw-bold">{data?.ItemTitle}</h2>
            <p className="text-muted mb-1">by {data?.ItemAuthor}</p>
            <p className="text-muted mb-3">{data?.ItemType}</p>

            <span className="badge bg-success mb-2">✔ Available</span>
            <p>
              <strong>Genre:</strong> Software Engineering
            </p>
            <p>
              <strong>Published:</strong> 2017
            </p>

            <p className="mt-3">
              <strong>Description:</strong>
              <br />A comprehensive guide to software architecture principles by
              Uncle Bob, helping developers write clean and scalable systems.
            </p>

            <div className="mt-4 d-flex flex-wrap gap-2">
              <button className="btn btn-primary">Borrow Book</button>
              <button className="btn btn-dark ">
                <Link
                  href="/"
                  className="text-white text-decoration-none fw-normal "
                >
                  Back
                </Link>
              </button>
            </div>
          </div>
        </div>

        <hr className="my-5" />

        <div className="row">
          <div className="col-12">
            <h4 className="mb-3">User Reviews</h4>

            <div className="border rounded p-3 mb-3">
              <strong>Ali Raza</strong> –{" "}
              <span className="text-warning">★★★★☆</span>
              <p className="mb-0">
                Excellent breakdown of clean code principles in larger systems.
              </p>
            </div>

            <div className="border rounded p-3 mb-3">
              <strong>Sarah K.</strong> –{" "}
              <span className="text-warning">★★★★★</span>
              <p className="mb-0">
                Every software engineer should read this book. Highly
                recommended!
              </p>
            </div>

            <form className="mt-4">
              <div className="mb-3">
                <label className="form-label">Your Review</label>
                <textarea
                  className="form-control"
                  rows={3}
                  placeholder="Write your thoughts..."
                ></textarea>
              </div>
              <button className="btn btn-sm btn-success">Submit Review</button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default BookDeta;

// import React from 'react';
// import { PrismaClient } from '@/app/generated/prisma';
// import Link from 'next/link';

// async function BookDeta({ params }: { params: Promise<{ id: string }> }) {
//   const { id } = await params;
//   const prisma = new PrismaClient();

//   // Fetch book with item transactions (copies)
//   const book = await prisma.items.findUnique({
//     where: { ItemId: parseInt(id) },
//     include: {
//       item_tran: true, // Fetch related copies
//     },
//   });

//   if (!book) {
//     return (
//       <div className="p-4 text-center text-red-600">
//         ❌ Book not found
//         <div className="mt-3">
//           <Link href="/" className="btn btn-dark text-white text-decoration-none">
//             Back to Home
//           </Link>
//         </div>
//       </div>
//     );
//   }

//   // Calculate available copies
//   const availableCopies = book.item_tran.filter((copy) => copy.IsAvailable).length;

//   return (
//     <div className="container py-4">
//       <div className="row g-4">
//         {/* Book Image */}
//         <div className="col-12 col-md-4 text-center position-relative">
//           <img
//             src="https://placehold.co/200x300"
//             alt="Book Cover"
//             className="img-fluid rounded shadow-sm"
//           />
//           <div className="mt-4">
//             <Link href="/" className="btn btn-dark text-white text-decoration-none fw-normal">
//               Back
//             </Link>
//           </div>
//         </div>

//         {/* Book Info */}
//         <div className="col-12 col-md-8">
//           <h2 className="fw-bold">{book.ItemTitle}</h2>
//           <p className="text-muted mb-1">by {book.ItemAuthor}</p>
//           <p className="text-muted mb-3">{book.ItemType}</p>

//           {availableCopies > 0 ? (
//             <span className="badge bg-success mb-2">✔ Available ({availableCopies}/{book.ItemQuantity})</span>
//           ) : (
//             <span className="badge bg-danger mb-2">❌ Not Available</span>
//           )}

//           <p>
//             <strong>Genre:</strong> Software Engineering
//           </p>
//           <p>
//             <strong>Published:</strong> 2017
//           </p>

//           <p className="mt-3">
//             <strong>Description:</strong>
//             <br />
//             {book.ItemDescription}
//           </p>

//           {/* Buttons */}
//           <div className="mt-4 d-flex flex-wrap gap-2">
//             {availableCopies > 0 ? (
//               <button className="btn btn-primary">Borrow Book</button>
//             ) : (
//               <button className="btn btn-outline-secondary">Reserve</button>
//             )}
//           </div>
//         </div>
//       </div>

//       <hr className="my-5" />

//       {/* Reviews Section */}
//       <div className="row">
//         <div className="col-12">
//           <h4 className="mb-3">User Reviews</h4>

//           <div className="border rounded p-3 mb-3">
//             <strong>Ali Raza</strong> – <span className="text-warning">★★★★☆</span>
//             <p className="mb-0">Excellent breakdown of clean code principles in larger systems.</p>
//           </div>

//           <div className="border rounded p-3 mb-3">
//             <strong>Sarah K.</strong> – <span className="text-warning">★★★★★</span>
//             <p className="mb-0">Every software engineer should read this book. Highly recommended!</p>
//           </div>

//           <form className="mt-4">
//             <div className="mb-3">
//               <label className="form-label">Your Review</label>
//               <textarea className="form-control" rows={3} placeholder="Write your thoughts..."></textarea>
//             </div>
//             <button className="btn btn-sm btn-success">Submit Review</button>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default BookDeta;
