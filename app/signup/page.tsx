// // "use client";

// // import { useState } from "react";
// // import { signupAction } from "@/app/action/AuthActions";

// // export default function SignupPage() {
// //   const [loading, setLoading] = useState(false);

// //   async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
// //     e.preventDefault();
// //     setLoading(true);

// //     const formData = new FormData(e.currentTarget);
// //     await signupAction(formData);

// //     setLoading(false);
// //   }

// //   return (
// //     <div className="min-h-screen flex items-center justify-center bg-gray-100">
// //       <div className="bg-white p-6 rounded shadow-md w-96">
// //         <h2 className="text-2xl font-bold mb-4 text-center">Sign Up</h2>
// //         <form onSubmit={handleSubmit}>
// //           <div className="mb-3">
// //             <label className="block mb-1 text-sm">Name</label>
// //             <input
// //               type="text"
// //               name="name"
// //               required
// //               className="border rounded w-full px-3 py-2"
// //               placeholder="Enter your name"
// //             />
// //           </div>

// //           <div className="mb-3">
// //             <label className="block mb-1 text-sm">Email</label>
// //             <input
// //               type="email"
// //               name="email"
// //               required
// //               className="border rounded w-full px-3 py-2"
// //               placeholder="Enter your email"
// //             />
// //           </div>

// //           <div className="mb-3">
// //             <label className="block mb-1 text-sm">Password</label>
// //             <input
// //               type="password"
// //               name="password"
// //               required
// //               className="border rounded w-full px-3 py-2"
// //               placeholder="Enter your password"
// //             />
// //           </div>

// //           <button
// //             type="submit"
// //             disabled={loading}
// //             className="bg-green-600 text-white w-full py-2 rounded"
// //           >
// //             {loading ? "Signing up..." : "Sign Up"}
// //           </button>
// //         </form>

// //         <p className="text-center text-sm mt-3">
// //           Already have an account?{" "}
// //           <a href="/login" className="text-blue-500">
// //             Login
// //           </a>
// //         </p>
// //       </div>
// //     </div>
// //   );
// // }

// // import SignupForm from "@/app/ui/SignupForm";

// // export default function SignupPage() {
// //   return (
// //     <div className="p-6">
// //       <SignupForm />
// //     </div>
// //   );
// // }
// "use client";

// import React from "react";
// import { signupAction } from "@/app/action/AuthActions";

// export default function SignupPage() {
//   return (
//     <form action={signupAction} className="max-w-md mx-auto p-4 shadow rounded">
//       <h2 className="text-xl font-bold mb-4">Sign Up</h2>
//       <input name="name" placeholder="Name" className="border p-2 w-full mb-3" required />
//       <input name="email" type="email" placeholder="Email" className="border p-2 w-full mb-3" required />
//       <input name="password" type="password" placeholder="Password" className="border p-2 w-full mb-3" required />
//       <select name="UserTypeName" className="border p-2 w-full mb-3" required>
//         <option value="Student">Student</option>
//         <option value="Librarian">Librarian</option>
//         <option value="Admin">Admin</option>
//       </select>
//       <button className="bg-blue-600 text-white w-full py-2 rounded">Sign Up</button>
//     </form>
//   );
// }

"use client";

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
