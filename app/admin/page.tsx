import Link from "next/link";
import React from "react";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export default async function AdminDashboard() {
  const totalBooks = await prisma.items.count();
  const totalUsers = await prisma.users.count();
  const activeBorrowings = await prisma.borrowings.count({ where: { IsReturned: false } });
  const totalBorrowings = await prisma.borrowings.count();

  return (
    <div>
      <h2 className="mb-4">📊 Admin Dashboard</h2>
      
      {/* Stats Cards */}
      <div className="row g-3 mb-4">
        <div className="col-md-3">
          <div className="card bg-primary text-white">
            <div className="card-body text-center">
              <h3>{totalBooks}</h3>
              <p className="mb-0">Total Books</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-success text-white">
            <div className="card-body text-center">
              <h3>{totalUsers}</h3>
              <p className="mb-0">Total Users</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-warning text-white">
            <div className="card-body text-center">
              <h3>{activeBorrowings}</h3>
              <p className="mb-0">Active Borrowings</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-info text-white">
            <div className="card-body text-center">
              <h3>{totalBorrowings}</h3>
              <p className="mb-0">Total Borrowings</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="row g-3">
        <div className="col-md-3">
          <Link href="/admin/books" className="card text-decoration-none">
            <div className="card-body text-center">
              <h1>📚</h1>
              <h5>Manage Books</h5>
              <p className="text-muted">Add, edit, delete books</p>
            </div>
          </Link>
        </div>
        <div className="col-md-3">
          <Link href="/admin/borrowings" className="card text-decoration-none">
            <div className="card-body text-center">
              <h1>📋</h1>
              <h5>Borrowings</h5>
              <p className="text-muted">Manage borrow/return</p>
            </div>
          </Link>
        </div>
        <div className="col-md-3">
          <Link href="/admin/users" className="card text-decoration-none">
            <div className="card-body text-center">
              <h1>👥</h1>
              <h5>Manage Users</h5>
              <p className="text-muted">View all users</p>
            </div>
          </Link>
        </div>
        <div className="col-md-3">
          <Link href="/admin/add" className="card text-decoration-none">
            <div className="card-body text-center">
              <h1>➕</h1>
              <h5>Add Book</h5>
              <p className="text-muted">Add new book</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
