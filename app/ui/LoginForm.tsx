// "use client";

// import React from "react";

// import { loginAction } from "@/app/action/AuthActions";
// import Link from "next/link";

// export default function LoginForm() {
//   return (
//     <form action={loginAction} className="max-w-md mx-auto p-4 shadow rounded">
//       <h2 className="text-xl font-bold mb-4">Login</h2>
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
//       <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded w-full">
//         Login
//       </button>
//       <hr/>
//     <Link href="/signup" className="w-full block">
//   <button type="button" className="bg-green-600 text-white px-4 py-2 rounded w-full">
//     Signup
//   </button>
// </Link>
//     </form>
//   );
// }

"use client";

import React from "react";
import { loginAction } from "@/app/action/AuthActions";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function LoginForm() {
  const pathname = usePathname(); // Get current page path

  return (
    <form action={loginAction} className="max-w-md mx-auto p-4 shadow rounded">
      <h2 className="text-xl font-bold mb-4">Login</h2>
      <input
        type="email"
        name="email"
        placeholder="Email"
        className="border p-2 w-full mb-3 rounded"
        required
      />
      <input
        type="password"
        name="password"
        placeholder="Password"
        className="border p-2 w-full mb-3 rounded"
        required
      />
      <button
        type="submit"
        className="bg-green-600 text-white px-4 py-2 rounded w-full"
      >
        Login
      </button>

      <hr className="my-4" />

      {/* Show Signup button only if NOT on signup page */}
      {pathname !== "/signup" && (
        <Link href="/signup" className="w-full block">
          <button
            type="button"
            className="bg-blue-600 text-white px-4 py-2 rounded w-full"
          >
            Signup
          </button>
        </Link>
      )}
    </form>
  );
}
