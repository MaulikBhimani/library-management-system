'use client';

import { signupAction } from "@/app/action/AuthActions";

export default function SignupPage() {
  return (
    <form action={signupAction} className="max-w-md mx-auto p-4 shadow rounded">
      <h2 className="text-xl font-bold mb-4">Sign Up</h2>
      <input type="text" name="name" placeholder="Name" className="border p-2 w-full mb-3 rounded" required />
      <input type="email" name="email" placeholder="Email" className="border p-2 w-full mb-3 rounded" required />
      <input type="password" name="password" placeholder="Password" className="border p-2 w-full mb-3 rounded" required />
      
      <select name="UserTypeName" className="form-select border p-2 w-full mb-3 rounded" required>
        <option value="Student">Student</option>
        <option value="Librarian">Librarian</option>
        <option value="Admin">Admin</option>
      </select>

      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded w-full">
        Sign Up
      </button>
    </form>
  );
}
