import { PrismaClient } from "@prisma/client";
import { cookies } from "next/headers";
import Link from "next/link";
import ProfileEditForm from "@/app/ui/ProfileEditForm";

const prisma = new PrismaClient();

export default async function Profile() {
  const cookieStore = await cookies();
  const userId = cookieStore.get("userId")?.value;

  if (!userId) {
    return (
      <div className="container py-4 text-center">
        <h2>Please login to view profile</h2>
        <Link href="/login" className="btn btn-primary">
          Login
        </Link>
      </div>
    );
  }

  const user = await prisma.users.findUnique({
    where: { UserId: parseInt(userId) },
    include: {
      patron: true,
      user_types: true,
    },
  });

  const borrowHistory = await prisma.item_tran.findMany({
    where: {
      patron: {
        UserID: parseInt(userId),
      },
    },
    include: {
      items: true,
    },
    orderBy: { ItemTranID: "desc" },
  });

  if (!user) return <p>Profile not found</p>;

  const patron = user.patron[0]; // Assuming one patron per user

  return (
    <div className="container py-4 fs-4">
      <div className="row d-flex justify-content-center">
        {/* Profile Info */}
        <div className="col-md-6">
          <div className="card">
            <div className="card-header">
              <h4>👤 My Profile</h4>
            </div>
            <div className="card-body">
              <p>
                <strong>Name:</strong> {user.UserName}
              </p>
              <p>
                <strong>Email:</strong> {user.UserEmail}
              </p>
              <p>
                <strong>Role:</strong> {user.user_types.UserTypeName}
              </p>
              {patron && (
                <>
                  <p>
                    <strong>Full Name:</strong> {patron.PatronFirstName}{" "}
                    {patron.PatronLastName}
                  </p>
                  <p>
                    <strong>Department:</strong> {patron.PatronDepartment}
                  </p>
                  <p>
                    <strong>Semester:</strong> {patron.PatronSemester}
                  </p>
                  <p>
                    <strong>Roll No:</strong> {patron.PatronRollNo}
                  </p>
                </>
              )}
              <ProfileEditForm user={user} patron={patron} />
            </div>
          </div>
        </div>
        {/* Borrow History */}
        {/* <div className="col-md-6">
          <div className="card">
            <div className="card-header">
              <h4>📚 Borrow History</h4>
            </div>
            <div className="card-body">
              {borrowHistory.length === 0 ? (
                <p>No books borrowed yet.</p>
              ) : (
                <div className="list-group">
                  {borrowHistory.map((record) => (
                    <div key={record.ItemTranID} className="list-group-item">
                      <div className="d-flex justify-content-between">
                        <div>
                          <h6>{record.items.ItemTitle}</h6>
                          <small>by {record.items.ItemAuthor}</small>
                        </div>
                        <div>
                          <span className={`badge ${record.IsAvailable ? 'bg-success' : 'bg-warning'}`}>
                            {record.IsAvailable ? 'Returned' : 'Borrowed'}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div> */}
      </div>
    </div>
  );
}
