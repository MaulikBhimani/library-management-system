
import Link from "next/link";
import { cookies } from "next/headers";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export default async function Navbar() {
  const cookieStore = await cookies();
  const userId = cookieStore.get("userId")?.value;

  let user = null;
  if (userId) {
    user = await prisma.users.findUnique({
      where: { UserId: parseInt(userId) },
      include: { user_types: true }, // user_types should have a role/TypeName field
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
        Maulik Bhimani
      </Link>

      {/* <div className="ms-auto d-flex align-items-center gap-3">
        {user ? (
          <>
            
            {user.user_types?.UserTypeName === "admin" ? (
              <Link href="/admin" className="btn btn-outline-success btn-sm">
                📊 Admin Dashboard
              </Link>
            ) : (
              <Link href="/student" className="btn btn-outline-info btn-sm">
                🎓 Student Dashboard
              </Link>
            )}

          
            <Link href="/student/profile" className="btn btn-outline-secondary btn-sm">
              👤 Profile
            </Link>
            <span className="fw-bold">{user.UserName}</span>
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
      </div> */}
<div className="ms-auto d-flex align-items-center gap-3">
  {user ? (
    <>
      {/* Show Dashboard link depending on role */}
      {user.user_types ? (
        user.user_types.UserTypeName.toLowerCase() === "admin" ? (
          <Link href="/admin" className="btn btn-outline-success btn-sm">
            📊 Admin Dashboard
          </Link>
        ) : (
          <Link href="/student" className="btn btn-outline-info btn-sm">
            🎓 Student Dashboard
          </Link>
        )
      ) : (
        <span className="text-danger">⚠️ No role assigned</span>
      )}

      {/* Common links */}
      <Link href="/student/profile" className="btn btn-outline-secondary btn-sm">
        👤 Profile
      </Link>
      <span className="fw-bold">{user.UserName}</span>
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
