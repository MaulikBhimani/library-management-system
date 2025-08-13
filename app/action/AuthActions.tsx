
// "use server";

// import { PrismaClient } from "@/app/generated/prisma";
// import bcrypt from "bcryptjs";
// import { cookies } from "next/headers";
// import { redirect } from "next/navigation";

// const prisma = new PrismaClient();

// // ✅ SIGNUP ACTION
// export async function signupAction(formData: FormData) {

//   const name = formData.get("name") as string;
//   const email = formData.get("email") as string;
//   const password = formData.get("password") as string;
//   const role = formData.get("UserTypeName") as string;

//   if (!name || !email || !password || !role) {
//     throw new Error("All fields are required.");
//   }

//   const hashedPassword = await bcrypt.hash(password, 10);

//   let userType = await prisma.user_types.findFirst({
//     where: { UserTypeName: role },
//   });

//   if (!userType) {
//     userType = await prisma.user_types.create({
//       data: {
//         UserTypeName: role,
//         IsAdmin: role === "Admin",
//         IsLibrarian: role === "Librarian",
//         IsStudent: role === "Student",
//       },
//     });
//   }

//   await prisma.users.create({
//     data: {
//       UserName: name,
//       UserEmail: email,
//       UserPassword: hashedPassword,
//       UserTypeID: userType.UserTypeID,
//     },
//   });

//   await prisma.patron.create({
//       data: {
//         PatronFirstName: userName,        // Empty for now
//         PatronMiddleName: "",
//         PatronLastName: "",
//         PatronDepartment: "",
//         PatronSemester: 0,
//         PatronRollNo: 0,
//         PatronEnrollmentNumber: "",
//         PatronImage: "",
//         UserID: users.UserId,        // Link to the created user
//       },
//     });

  

//   redirect("/login");
// }

"use server";

import { PrismaClient } from "@/app/generated/prisma";
import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";

const prisma = new PrismaClient();

export async function signupAction(formData: FormData) {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const role = formData.get("UserTypeName") as string;

  if (!name || !email || !password || !role) {
    throw new Error("All fields are required.");
  }

  const existingUser = await prisma.users.findUnique({
    where: { UserEmail: email },
  });
  if (existingUser) throw new Error("Email already registered");

  const hashedPassword = await bcrypt.hash(password, 10);

  // Find or create role
  let userType = await prisma.user_types.findFirst({
    where: { UserTypeName: role },
  });

  if (!userType) {
    userType = await prisma.user_types.create({
      data: {
        UserTypeName: role,
        IsAdmin: role === "Admin",
        IsLibrarian: role === "Librarian",
        IsStudent: role === "Student",
      },
    });
  }

  // ✅ Use transaction
  await prisma.$transaction(async (tx) => {
    const newUser = await tx.users.create({
      data: {
        UserName: name,
        UserEmail: email,
        UserPassword: hashedPassword,
        UserTypeID: userType.UserTypeID,
      },
    });

    await tx.patron.create({
      data: {
        PatronFirstName: newUser.UserName, // ✅ use UserName
        PatronMiddleName: "",
        PatronLastName: "",
        PatronDepartment: "",
        PatronSemester: 0,
        PatronRollNo: 0,
        PatronEnrollmentNumber: "",
        PatronImage: "",
        UserID: newUser.UserId, // ✅ link user
      },
    });
  });

  redirect("/login");
}


// ✅ LOGIN ACTION
export async function loginAction(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (!email || !password) throw new Error("Email and password required");

  const user = await prisma.users.findUnique({
    where: { UserEmail: email },
    include: { user_types: true },
  });

  if (!user) throw new Error("User not found");

  const isMatch = await bcrypt.compare(password, user.UserPassword);
  if (!isMatch) throw new Error("Invalid password");

  (await cookies()).set("userId", String(user.UserId), { httpOnly: true });

  if (user.user_types.IsAdmin) redirect("/admin");
  if (user.user_types.IsLibrarian) redirect("/librarian");
  redirect("/student");
}

