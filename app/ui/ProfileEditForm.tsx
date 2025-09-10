'use client';

import { useState } from 'react';

interface User {
  UserId: number;
  UserName: string;
  UserEmail: string;
}

interface Patron {
  PatronID: number;
  PatronFirstName: string;
  PatronMiddleName: string;
  PatronLastName: string;
  PatronDepartment: string;
  PatronSemester: number;
  PatronRollNo: number;
}

interface ProfileEditFormProps {
  user: User;
  patron?: Patron;
}

export default function ProfileEditForm({ user, patron }: ProfileEditFormProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    userName: user.UserName,
    firstName: patron?.PatronFirstName || '',
    middleName: patron?.PatronMiddleName || '',
    lastName: patron?.PatronLastName || '',
    department: patron?.PatronDepartment || '',
    semester: patron?.PatronSemester || 1,
    rollNo: patron?.PatronRollNo || 0
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('/api/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        alert('Profile updated successfully!');
        setIsEditing(false);
        window.location.reload();
      } else {
        alert('Failed to update profile');
      }
    } catch (error) {
      alert('Error updating profile');
    } finally {
      setLoading(false);
    }
  };

  if (!isEditing) {
    return (
      <button 
        onClick={() => setIsEditing(true)}
        className="btn btn-outline-primary btn-sm"
      >
        ✏️ Edit Profile
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-3">
      <div className="mb-2">
        <label className="form-label">Username</label>
        <input
          type="text"
          className="form-control form-control-sm"
          value={formData.userName}
          onChange={(e) => setFormData({...formData, userName: e.target.value})}
          required
        />
      </div>

      <div className="row">
        <div className="col-4 mb-2">
          <label className="form-label">First Name</label>
          <input
            type="text"
            className="form-control form-control-sm"
            value={formData.firstName}
            onChange={(e) => setFormData({...formData, firstName: e.target.value})}
          />
        </div>
        <div className="col-4 mb-2">
          <label className="form-label">Middle Name</label>
          <input
            type="text"
            className="form-control form-control-sm"
            value={formData.middleName}
            onChange={(e) => setFormData({...formData, middleName: e.target.value})}
          />
        </div>
        <div className="col-4 mb-2">
          <label className="form-label">Last Name</label>
          <input
            type="text"
            className="form-control form-control-sm"
            value={formData.lastName}
            onChange={(e) => setFormData({...formData, lastName: e.target.value})}
          />
        </div>
      </div>

      <div className="row">
        <div className="col-6 mb-2">
          <label className="form-label">Department</label>
          <input
            type="text"
            className="form-control form-control-sm"
            value={formData.department}
            onChange={(e) => setFormData({...formData, department: e.target.value})}
          />
        </div>
        <div className="col-3 mb-2">
          <label className="form-label">Semester</label>
          <input
            type="number"
            className="form-control form-control-sm"
            value={formData.semester}
            onChange={(e) => setFormData({...formData, semester: parseInt(e.target.value)})}
          />
        </div>
        <div className="col-3 mb-2">
          <label className="form-label">Roll No</label>
          <input
            type="number"
            className="form-control form-control-sm"
            value={formData.rollNo}
            onChange={(e) => setFormData({...formData, rollNo: parseInt(e.target.value)})}
          />
        </div>
      </div>

      <div className="d-flex gap-2">
        <button 
          type="submit" 
          disabled={loading}
          className="btn btn-success btn-sm"
        >
          {loading ? 'Saving...' : '💾 Save'}
        </button>
        <button 
          type="button"
          onClick={() => setIsEditing(false)}
          className="btn btn-secondary btn-sm"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
