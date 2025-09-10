import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default async function AdminUsers() {
  const users = await prisma.users.findMany({
    include: {
      user_types: true,
      patron: true,
      borrowings: {
        where: { IsReturned: false }
      }
    },
    orderBy: { UserId: 'desc' }
  });

  return (
    <div>
      <h2 className="mb-4">👥 Manage Users</h2>

      <div className="card">
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-hover">
              <thead className="table-light">
                <tr>
                  <th>ID</th>
                  <th>User Details</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Department</th>
                  <th>Active Books</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => {
                  const patron = user.patron[0];
                  const activeBorrowings = user.borrowings.length;

                  return (
                    <tr key={user.UserId}>
                      <td>{user.UserId}</td>
                      <td>
                        <div>
                          <strong>{user.UserName}</strong>
                          {patron && (
                            <>
                              <br />
                              <small className="text-muted">
                                {patron.PatronFirstName} {patron.PatronLastName}
                              </small>
                              <br />
                              <small className="text-muted">
                                Roll: {patron.PatronRollNo} | Sem: {patron.PatronSemester}
                              </small>
                            </>
                          )}
                        </div>
                      </td>
                      <td>{user.UserEmail}</td>
                      <td>
                        <span className={`badge ${user.user_types.IsAdmin ? 'bg-danger' : 'bg-primary'}`}>
                          {user.user_types.IsAdmin ? 'Admin' : 'Student'}
                        </span>
                      </td>
                      <td>{patron?.PatronDepartment || 'N/A'}</td>
                      <td>
                        <span className={`badge ${activeBorrowings > 0 ? 'bg-warning' : 'bg-success'}`}>
                          {activeBorrowings}
                        </span>
                      </td>
                      <td>
                        <span className="badge bg-success">Active</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="mt-4">
        <div className="row">
          <div className="col-md-3">
            <div className="card bg-primary text-white">
              <div className="card-body text-center">
                <h3>{users.length}</h3>
                <p className="mb-0">Total Users</p>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card bg-success text-white">
              <div className="card-body text-center">
                <h3>{users.filter(u => u.user_types.IsStudent).length}</h3>
                <p className="mb-0">Students</p>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card bg-danger text-white">
              <div className="card-body text-center">
                <h3>{users.filter(u => u.user_types.IsAdmin).length}</h3>
                <p className="mb-0">Admins</p>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card bg-warning text-white">
              <div className="card-body text-center">
                <h3>{users.filter(u => u.borrowings.length > 0).length}</h3>
                <p className="mb-0">Active Borrowers</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
