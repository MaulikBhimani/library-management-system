import Link from "next/link";
import React from "react";
import { PrismaClient } from "@/app/generated/prisma";
import DeleteButton from "@/app/ui/DeleteButton";

// import {  PrismaClient } from '../generated/prisma'
// import DeleteButton from '../ui/DeleteButton';

async function AdminDeshbord() {
  const prisma = new PrismaClient();
  const data = await prisma.items.findMany();
  const studentdata = await prisma.users.findMany();
  const roaltdata = await prisma.user_types.findMany();

  return (
    <>
      <div className="container py-4">
        <div className="row g-3 mb-4">
          <div className="col-6 col-sm-4 col-md-2">
            <div className="card text-center">
              <div className="card-body p-2">
                <p className="text-muted small mb-1">Total Books</p>
                <h5 className="fw-bold mb-0">1240</h5>
              </div>
            </div>
          </div>
          <div className="col-6 col-sm-4 col-md-2">
            <div className="card text-center">
              <div className="card-body p-2">
                <p className="text-muted small mb-1">Borrowed Today</p>
                <h5 className="fw-bold mb-0">42</h5>
              </div>
            </div>
          </div>
          <div className="col-6 col-sm-4 col-md-2">
            <div className="card text-center">
              <div className="card-body p-2">
                <p className="text-muted small mb-1">Returned</p>
                <h5 className="fw-bold mb-0">39</h5>
              </div>
            </div>
          </div>
          <div className="col-6 col-sm-4 col-md-2">
            <div className="card text-center">
              <div className="card-body p-2">
                <p className="text-muted small mb-1">Overdue</p>
                <h5 className="fw-bold mb-0 text-danger">5</h5>
              </div>
            </div>
          </div>
          <div className="col-6 col-sm-4 col-md-2">
            <div className="card text-center">
              <div className="card-body p-2">
                <p className="text-muted small mb-1">New Users</p>
                <h5 className="fw-bold mb-0">12</h5>
              </div>
            </div>
          </div>
          <div className="col-6 col-sm-4 col-md-2">
            <div className="card text-center">
              <div className="card-body p-2">
                <p className="text-muted small mb-1">
                  <button>
                    <Link href="/admin/add/">Add Book</Link>
                    <br />
                  </button>
                </p>
                <p className="text-muted small mb-1"></p>
              </div>
            </div>
          </div>
        </div>

        {/* <div className="row g-3 mb-4">
    <div className="col-md-6">
      <div className="card h-100">
        <div className="card-header small text-muted">student</div>
        <div className="card-body">
          <div className="text-center text-muted">[Chart Placeholder]</div>
        </div>
      </div>
    </div>
    <div className="col-md-6">
      <div className="card h-100">
        <div className="card-header small text-muted">Active Borrowers</div>
        <div className="card-body">
          <div className="text-center text-muted">[Chart Placeholder]</div>
        </div>
      </div>
    </div>
  </div> */}

        <div className="row g-3">
          <div className="col-12">
            <div className="card">
              <div className="card-header">Studnet List</div>
              <div className="table-responsive">
                <table className="table table-bordered mb-0 text-center align-middle">
                  <thead className="table-light">
                    <tr>
                      <th>Studnet Name </th>
                      <th>Email</th>
                      <th>Roal</th>
                      <th>Borrow</th>
                      {/* <th>ItemType</th> */}
                      {/* <th>ItemPrice</th> */}
                      {/* <th>ItemDescription</th> */}
                    </tr>
                  </thead>
                  <tbody>
                    {studentdata.map((user: any) => {
                      
                      const role = roaltdata.find(
                        (r: any) => r.UserTypeID === user.UserTypeID
                      );

                      let roleName = "No Role";
                      if (role) {
                        if (role.IsAdmin === true) roleName = "Admin";
                        else if (role.IsStudent === true) roleName = "Student";
                        else if (role.IsLibrarian === true)
                          roleName = "Librarian";
                      }

                      return (
                        <tr key={user.UserId}>
                          <td>{user.UserName}</td>
                          <td>{user.UserEmail}</td>
                          <td>{roleName}</td>
                          <td></td>
                          <td>
                            <DeleteButton id={parseInt(user.UserId)} />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>

                </table>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-3">
        <div className="col-12">
          <div className="card">
            <div className="card-header">Book List</div>
            <div className="table-responsive">
              <table className="table table-bordered mb-0 text-center align-middle">
                <thead className="table-light">
                  <tr>
                    <th>ItemId </th>
                    <th>ItemTitle</th>
                    <th>ItemAuthor</th>
                    <th>ItemType</th>
                    <th>ItemPrice</th>
                    <th>ItemDescription</th>
                  </tr>
                </thead>
                <tbody>
                  {data.map((i: any) => (
                    <tr key={i.ItemId}>
                      <td>{i.ItemId}</td>
                      <td>{i.ItemTitle}</td>
                      <td>{i.ItemAuthor}</td>
                      <td>{i.ItemType}</td>
                      <td>{i.ItemPrice}</td>
                      <td>{i.ItemDescription}</td>
                      <td>
                        <DeleteButton id={parseInt(i.ItemId)} />
                      </td>
                      <td>
                        <Link href={"/admin/edit/" + i.ItemId}>Edit</Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

    </>
  );
}

export default AdminDeshbord;
