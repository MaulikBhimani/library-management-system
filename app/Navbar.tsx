// "use client";

// import React from "react";
// import Link from "next/link";

// export default function Navbar() {
//   // Simulating authentication state
//   const isLoggedIn = false; // Change to true after login

//   return (
//     <nav className="navbar navbar-expand-lg navbar-light bg-light px-3">
//       <Link href="/" className="navbar-brand d-flex align-items-center">
//         <img
//           src="/logo.jpg"
//           alt="Logo"
//           width="40"
//           height="40"
//           className="d-inline-block align-text-center me-2"
//         />
//         MyBrand
//       </Link>

//       <div className="ms-auto d-flex align-items-center gap-3">
//         {isLoggedIn ? (
//           <>
//             <Link href="/profile" className="text-decoration-none">
//               <img
//                 src="https://via.placeholder.com/40"
//                 alt="Profile"
//                 className="rounded-circle"
//                 width="40"
//                 height="40"
//               />
//             </Link>
//             <button className="btn btn-outline-danger btn-sm">Logout</button>
//           </>
//         ) : (
//           <>
//             <Link href="/login" className="btn btn-outline-primary btn-sm">
//               Login
//             </Link>
//             <Link href="/signup" className="btn btn-primary btn-sm">
//               Sign Up
//             </Link>
//           </>
//         )}
//       </div>
//     </nav>
//   );
// }

// "use client";

// import React, { useState, useEffect } from "react";
// import Link from "next/link";

// export default function Navbar() {
//   // Simulated authentication (Replace with real auth logic)
//   const [isLoggedIn, setIsLoggedIn] = useState(false);
//   const [userName, setUserName] = useState("");

//   // Simulate fetching user data after login
//   useEffect(() => {
//     const storedUser = localStorage.getItem("user");
//     if (storedUser) {
//       const user = JSON.parse(storedUser);
//       setIsLoggedIn(true);
//       setUserName(user.name); // name from stored session
//     }
//   }, []);

//   const handleLogout = () => {
//     localStorage.removeItem("user");
//     setIsLoggedIn(false);
//     setUserName("");
//     window.location.href = "/"; // redirect to home
//   };

//   return (
//     <nav className="navbar navbar-expand-lg navbar-light bg-light px-3">
//       <Link href="/" className="navbar-brand d-flex align-items-center">
//         <img
//           src="/logo.jpg"
//           alt="Logo"
//           width="40"
//           height="40"
//           className="d-inline-block align-text-center me-2"
//         />
//         MyBrand
//       </Link>

//       <div className="ms-auto d-flex align-items-center gap-3">
//         {isLoggedIn ? (
//           <>
//             <span className="fw-bold">Hello, {userName}</span>
//             <Link href="/profile" className="text-decoration-none">
//               <img
//                 src="https://via.placeholder.com/40"
//                 alt="Profile"
//                 className="rounded-circle"
//                 width="40"
//                 height="40"
//               />
//             </Link>
//             <button
//               onClick={handleLogout}
//               className="btn btn-outline-danger btn-sm"
//             >
//               Logout
//             </button>
//           </>
//         ) : (
//           <>
//             <Link href="/login" className="btn btn-outline-primary btn-sm">
//               Login
//             </Link>
//             <Link href="/signup" className="btn btn-primary btn-sm">
//               Sign Up
//             </Link>
//           </>
//         )}
//       </div>
//     </nav>
//   );
// }

// app/Navbar.tsx (Server Component)
// import Link from "next/link";
// import { cookies } from "next/headers";
// import { PrismaClient } from "@/app/generated/prisma";

// const prisma = new PrismaClient();

// export default async function Navbar() {
//   const cookieStore = await cookies();
//   const userId = cookieStore.get("userId")?.value;

//   let user = null;
//   if (userId) {
//     user = await prisma.users.findUnique({
//       where: { UserId: parseInt(userId) },
//       include: { user_types: true },
//     });
//   }

//   return (
//     <nav className="navbar navbar-expand-lg navbar-light bg-light px-3">
//       <Link href="/logo" className="navbar-brand d-flex align-items-center">
//         <img
//           src="/logo.jpg"
//           alt="Logo"
//           width="40"
//           height="40"
//           className="d-inline-block align-text-center me-2"
//         />
//         MyBrand
//       </Link>

//       <div className="ms-auto d-flex align-items-center gap-3">
//         {user ? (
//           <>
//             <span className="me-3">
//               {user.UserName} ({user.user_types.UserTypeName})
//             </span>
//             <Link href="/profile" className="text-decoration-none">
//               <img
//                 src="https://via.placeholder.com/40"
//                 alt="Profile"
//                 className="rounded-circle"
//                 width="40"
//                 height="40"
//               />
//             </Link>
//             <form action="/api/auth/logout" method="POST">
//               <button type="submit" className="btn btn-outline-danger btn-sm">
//                 Logout
//               </button>
//             </form>
//           </>
//         ) : (
//           <>
//             <Link href="/login" className="btn btn-outline-primary btn-sm">
//               Login
//             </Link>
//             <Link href="/signup" className="btn btn-primary btn-sm">
//               Sign Up
//             </Link>
//           </>
//         )}
//       </div>
//     </nav>
//   );
// }
// "use client";

// import { useEffect, useState } from "react";
// import Link from "next/link";

// export default function Navbar() {
//   const [user, setUser] = useState<{ name: string; role: string } | null>(null);

//   useEffect(() => {
//     fetch("/api/me")
//       .then(res => res.json())
//       .then(data => {
//         if (data.user) setUser(data.user);
//       });
//   }, []);

//   return (
//     <nav className="navbar navbar-expand-lg navbar-light bg-light px-3">
//       <Link href="/" className="navbar-brand d-flex align-items-center">
//         MyBrand
//       </Link>

//       <div className="ms-auto d-flex align-items-center gap-3">
//         {user ? (
//           <>
//             <span>{user.name} ({user.role})</span>
//             <form action="/api/logout" method="post">
//               <button type="submit" className="btn btn-outline-danger btn-sm">Logout</button>
//             </form>
//           </>
//         ) : (
//           <>
//             <Link href="/login" className="btn btn-outline-primary btn-sm">Login</Link>
//             <Link href="/signup" className="btn btn-primary btn-sm">Sign Up</Link>
//           </>
//         )}
//       </div>
//     </nav>
//   );
// }

import Link from "next/link";
import { cookies } from "next/headers";
import { PrismaClient } from "@/app/generated/prisma";

const prisma = new PrismaClient();

export default async function Navbar() {
  
  const cookieStore = await cookies();
  const userId = cookieStore.get("userId")?.value;

  let user = null;
  if (userId) {
    user = await prisma.users.findUnique({
      where: { UserId: parseInt(userId) },
      include: { user_types: true },
    });
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light px-3">
      <Link href="/" className="navbar-brand d-flex align-items-center">
        <img
          src="/logo.jpg"
          alt="Logo"
          width="40"
          height="40"
          className="d-inline-block align-text-center me-2"
        />
        MyBrand
      </Link>

      <div className="ms-auto d-flex align-items-center gap-3">
        {user ? (
          <>
            <span className="fw-bold">
              {user.UserName} ({user.user_types.UserTypeName})
            </span>
            <form action="/api/logout" method="post">
              <button className="btn btn-outline-danger btn-sm">Logout</button>
            </form>
          </>
        ) : (
          <>
            <Link href="/login" className="btn btn-outline-primary btn-sm">
              Login
            </Link>
            <Link href="/signup" className="btn btn-primary btn-sm">
              Sign Up
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
