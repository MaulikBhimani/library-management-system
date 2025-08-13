import React from 'react'
import {ItemactionAdd} from '@/app/action/UseractionDelete'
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

              <button type="submit" className="btn btn-primary w-100">
                Add Book
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>

      {/* <div className="container py-4">
  <div className="col-md-8 mx-auto">
    <div className="card shadow-sm border-0">
      <div className="card-body p-4">
        <h3 className="fw-bold mb-4 text-center">➕ Add New Book</h3>

        <form >
          <div className="mb-3">
            <label className="form-label">Book Title</label>
            <input type="text" className="form-control" placeholder="Enter book title" required/>
          </div>

          <div className="mb-3">
            <label className="form-label">Author Name</label>
            <input type="text" className="form-control" placeholder="Enter author name" required/>
          </div>

          <div className="mb-3">
            <label className="form-label">ISBN</label>
            <input type="text" className="form-control" placeholder="978-XXXXXXXXXX" required/>
          </div>

          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">Category</label>
              <select className="form-select" required>
                <option selected disabled>Select category</option>
                <option>Science</option>
                <option>Technology</option>
                <option>Fiction</option>
                <option>History</option>
              </select>
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label">Publication Year</label>
              <input type="number" className="form-control" placeholder="e.g. 2020" required/>
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label">Total Copies</label>
            <input type="number" className="form-control" placeholder="e.g. 5" required/>
          </div>

          <div className="mb-3">
            <label className="form-label">Book Description</label>
            <textarea className="form-control" rows={3} placeholder="Brief description..."></textarea>
          </div>

          <div className="mb-3">
            <label className="form-label">Upload Cover Image</label>
            <input type="file" className="form-control"/>
          </div>

          <button type="submit" className="btn btn-primary w-100">Add Book</button>
        </form>
      </div>
    </div>
  </div>
      </div> */}

      {/* <div className="container py-4">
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

          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">Price</label>
              <input
                type="text"
                name="ItemPrice"
                className="form-control"
                placeholder="e.g. 500"
                required
              />
            </div>
           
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


          <button type="submit" 
          className="btn btn-primary w-100">
            Add Book
          </button>
        </form>
      </div>
    </div>
  </div>
</div> */}


    </>
  )
}

export default AdminAddBooks