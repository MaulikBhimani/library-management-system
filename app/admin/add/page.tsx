import React from "react";
import { ItemactionAdd } from "@/app/action/UseractionDelete";
function AdminAddBooks() {
  return (
    <>
      <div className="container py-4">
        <div className="col-md-8 mx-auto">
          <div className="card shadow-sm border-0">
            <div className="card-body p-4">
              <h3 className="fw-bold mb-4 text-center">➕ Add New Book</h3>

              <form action={ItemactionAdd}>
                <div className="mb-3">
                  <label className="form-label">Book Title</label>
                  <input
                    type="text"
                    name="ItemTitle"
                    className="form-control"
                    placeholder="Enter book title"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Author Name</label>
                  <input
                    type="text"
                    name="ItemAuthor"
                    className="form-control"
                    placeholder="Enter author name"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Book Type</label>
                  <input
                    type="text"
                    name="ItemType"
                    className="form-control"
                    placeholder="Enter book type"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Price</label>
                  <input
                    type="text"
                    name="ItemPrice"
                    className="form-control"
                    placeholder="e.g. 500"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Total Copies</label>
                  <input
                    type="text"
                    name="TotalCopies"
                    className="form-control"
                    placeholder="e.g. 5"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Book Description</label>
                  <textarea
                    name="ItemDescription"
                    className="form-control"
                    rows={3}
                    placeholder="Brief description..."
                  ></textarea>
                </div>

                <div className="mb-3">
                  <label className="form-label">Book Cover Image URL</label>
                  <input
                    type="url"
                    name="ItemPicture"
                    className="form-control"
                    placeholder="https://example.com/book-cover.jpg"
                  />
                  <small className="form-text text-muted">
                    Optional: Enter a URL for the book cover image
                  </small>
                </div>

                <button type="submit" className="btn btn-primary w-100">
                  Add Book
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default AdminAddBooks;
