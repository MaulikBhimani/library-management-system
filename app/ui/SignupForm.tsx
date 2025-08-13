// "use client";

// import React from "react";
// import { signupAction } from "@/app/action/AuthActions";

// export default function SignupForm() {
//   return (
//     <form action={signupAction} className="max-w-md mx-auto p-4 shadow rounded">
//       <h2 className="text-xl font-bold mb-4">Signup</h2>
//       <input
//         type="text"
//         name="name"
//         placeholder="Name"
//         className="border p-2 w-full mb-3 rounded"
//         required
//       />
//       <input
//         type="email"
//         name="email"
//         placeholder="Email"
//         className="border p-2 w-full mb-3 rounded"
//         required
//       />
//       <input
//         type="password"
//         name="password"
//         placeholder="Password"
//         className="border p-2 w-full mb-3 rounded"
//         required
//       />
//       <select name="UserTypeName" className="form-select" required>
//         <option value="Student">Student</option>
//         <option value="Librarian">Librarian</option>
//         <option value="Admin">Admin</option>
//       </select>

//       <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded w-full">
//         Signup
//       </button>
//     </form>
//   );
// }
"use client";

import React from "react";
import { signupAction } from "@/app/action/AuthActions";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function SignupForm() {
  const pathname = usePathname(); // Current route

  return (
    <form
      action={signupAction}
      className="max-w-md mx-auto p-4 shadow rounded bg-white"
    >
      <h2 className="text-xl font-bold mb-4">Signup</h2>

      {/* Username */}
      <input
        type="text"
        name="username"
        placeholder="Username"
        className="border p-2 w-full mb-3 rounded"
        required
      />

      {/* Email */}
      <input
        type="email"
        name="email"
        placeholder="Email"
        className="border p-2 w-full mb-3 rounded"
        required
      />

      {/* Password */}
      <input
        type="password"
        name="password"
        placeholder="Password"
        className="border p-2 w-full mb-3 rounded"
        required
      />

      {/* ✅ User Type Dropdown */}
      <div className="mb-4">
        <label className="block mb-2 font-semibold">Select Role</label>
        <select
          name="UserTypeName"
          className="form-select border p-2 w-full rounded"
          required
        >
          <option value="Student">Student</option>
          <option value="Librarian">Librarian</option>
          <option value="Admin">Admin</option>
        </select>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded w-full"
      >
        Signup
      </button>

      <hr className="my-4" />

      {/* Show Login button only if NOT on /login */}
      {pathname !== "/login" && (
        <Link href="/login" className="w-full block">
          <button
            type="button"
            className="bg-green-600 text-white px-4 py-2 rounded w-full"
          >
            Login
          </button>
        </Link>
      )}
    </form>
  );
}
