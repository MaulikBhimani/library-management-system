// "use client";

// import { useState } from "react";
// import { loginAction } from "@/app/action/AuthActions";

// export default function LoginPage() {
//   const [loading, setLoading] = useState(false);

//   async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
//     e.preventDefault();
//     setLoading(true);

//     const formData = new FormData(e.currentTarget);
//     await loginAction(formData);

//     setLoading(false);
//   }

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100">
//       <div className="bg-white p-6 rounded shadow-md w-96">
//         <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>
//         <form onSubmit={handleSubmit}>
//           <div className="mb-3">
//             <label className="block mb-1 text-sm">Email</label>
//             <input
//               type="email"
//               name="email"
//               required
//               className="border rounded w-full px-3 py-2"
//               placeholder="Enter your email"
//             />
//           </div>

//           <div className="mb-3">
//             <label className="block mb-1 text-sm">Password</label>
//             <input
//               type="password"
//               name="password"
//               required
//               className="border rounded w-full px-3 py-2"
//               placeholder="Enter your password"
//             />
//           </div>

//           <button
//             type="submit"
//             disabled={loading}
//             className="bg-blue-600 text-white w-full py-2 rounded"
//           >
//             {loading ? "Logging in..." : "Login"}
//           </button>
//         </form>

//         <p className="text-center text-sm mt-3">
//           Don’t have an account?{" "}
//           <a href="/signup" className="text-blue-500">
//             Sign Up
//           </a>
//         </p>
//       </div>
//     </div>
//   );
// }

// import LoginForm from "@/app/ui/LoginForm";

// export default function LoginPage() {
//   return (
//     <div className="p-6">
//       <LoginForm />
//     </div>
//   );
// }


// "use client";

// import React from "react";
// import { loginAction } from "@/app/action/AuthActions";

// export default function LoginPage() {
//   return (
//     <form action={loginAction} className="max-w-md mx-auto p-4 shadow rounded">
//       <h2 className="text-xl font-bold mb-4">Login</h2>
//       <input name="email" type="email" placeholder="Email" className="border p-2 w-full mb-3" required />
//       <input name="password" type="password" placeholder="Password" className="border p-2 w-full mb-3" required />
//       <button className="bg-green-600 text-white w-full py-2 rounded">Login</button>
//     </form>
//   );
// }

"use client";

import { loginAction } from "@/app/action/AuthActions";
import Link from "next/link";

export default function LoginPage() {
  return (
    <form action={loginAction} className="max-w-md mx-auto p-4 shadow rounded">
      <h2 className="text-xl font-bold mb-4">Login</h2>
      <input type="email" name="email" placeholder="Email" className="border p-2 w-full mb-3 rounded" required />
      <input type="password" name="password" placeholder="Password" className="border p-2 w-full mb-3 rounded" required />
      
      <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded w-full">
        Login
      </button>
      <div className="mt-3 text-center">
        <Link href="/signup" className="text-blue-600 hover:underline">Create an account</Link>
      </div>
    </form>
  );
}
