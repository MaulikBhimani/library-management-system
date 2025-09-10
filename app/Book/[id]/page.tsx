import React from "react";
import { PrismaClient } from "../../generated/prisma";
import Link from "next/link";
import BorrowButton from "../../ui/BorrowButton";

async function BookDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const prisma = new PrismaClient();
  
  const book = await prisma.items.findUnique({
    where: { ItemId: parseInt(id) },
    include: {
      borrowings: {
        where: { IsReturned: false }
      }
    },
  });

  if (!book) {
    return (
      <div className="container py-4 text-center">
        <h2>📚 Book Not Found</h2>
        <p className="text-muted mb-4">The book you're looking for doesn't exist.</p>
        <Link href="/" className="btn btn-primary">Back to Home</Link>
      </div>
    );
  }

  const totalCopies = parseInt(book.ItemQuantity) || 0;
  const borrowedCount = book.borrowings.length;
  const availableCopies = totalCopies - borrowedCount;
  
  const displayTotal = totalCopies;
  const displayAvailable = availableCopies;

  return (
    <div className="container py-4">
      {/* Main Book Info */}
      <div className="row g-4 mb-5">
        {/* Left: Book Image */}
        <div className="col-12 col-md-5 col-lg-4">
          <div className="text-center">
            <img
              src={book.ItemPicture || "https://placehold.co/300x400"}
              alt={book.ItemTitle}
              className="img-fluid rounded shadow-sm"
              style={{ maxHeight: '400px', width: 'auto' }}
            />
          </div>
        </div>

        {/* Right: Book Details */}
        <div className="col-12 col-md-7 col-lg-8">
          <h1 className="fw-bold mb-2">{book.ItemTitle}</h1>
          <p className="text-muted fs-5 mb-1">by <span className="text-primary">{book.ItemAuthor}</span></p>
          <p className="text-muted mb-3">{book.ItemType}</p>

          {/* Availability */}
          <div className="mb-3">
            {displayAvailable > 0 ? (
              <span className="badge bg-success fs-6 me-2">✔ Available</span>
            ) : (
              <span className="badge bg-danger fs-6 me-2">❌ Not Available</span>
            )}
            <small className="text-muted">({displayAvailable}/{displayTotal} copies available)</small>
          </div>

          {/* Price */}
          <div className="mb-3">
            <span className="fs-4 fw-bold text-success">₹{book.ItemPrice}</span>
          </div>

          {/* Description */}
          <div className="mb-4">
            <h5>About this book</h5>
            <p className="text-muted">
              {book.ItemDescription || "A comprehensive guide that will help you understand the concepts and principles covered in this book."}
            </p>
          </div>

          {/* Book Details */}
          <div className="mb-4">
            <h6>Book Details</h6>
            <ul className="list-unstyled">
              <li><strong>Author:</strong> {book.ItemAuthor}</li>
              <li><strong>Type/Genre:</strong> {book.ItemType}</li>
              <li><strong>Total Copies:</strong> {book.ItemQuantity}</li>
              <li><strong>Available:</strong> {displayAvailable} copies</li>
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="d-flex flex-wrap gap-3 align-items-center">
            <div className="btn-group">
              <BorrowButton bookId={book.ItemId} availableCopies={displayAvailable} variant="large" />
            </div>
            <button className="btn btn-outline-secondary">
              📋 Add to Wishlist
            </button>
            <Link href="/" className="btn btn-outline-dark">
              ← Back to Books
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookDetail;

