import React from 'react'

function profile() {
  return (
    <>
        
<div className="container py-4">
  <div className="col-lg-8 mx-auto">
    <div className="card shadow-sm border-0">
      <div className="card-body p-4">
        <h3 className="fw-bold mb-4 text-center">👤 My Profile</h3>

        <form>
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">Full Name</label>
              <input type="text" className="form-control" value="Ali Raza" required/>
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label">Email</label>
              <input type="email" className="form-control" value="ali.raza@example.com" disabled/>
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label">Phone Number</label>
            <input type="text" className="form-control" value="+92-300-1234567"/>
          </div>

          <div className="mb-3">
            <label className="form-label">Address</label>
            <textarea className="form-control" rows={2}>Lahore, Pakistan</textarea>
          </div>

          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">Role</label>
              <input type="text" className="form-control" value="Student" disabled/>
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label">Member Since</label>
              <input type="text" className="form-control" value="January 2024" disabled/>
            </div>
          </div>

          <button type="submit" className="btn btn-primary w-100">Update Profile</button>
        </form>

        <hr className="my-4" />

        <div className="text-center">
          <p className="text-muted mb-2">Want to change your password?</p>
          <a href="#" className="btn btn-outline-secondary btn-sm">Change Password</a>
        </div>
      </div>
    </div>
  </div>
</div>

    </>
  )
}

export default profile