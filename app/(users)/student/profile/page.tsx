// import { PrismaClient } from '@/app/generated/prisma';

// const prisma = new PrismaClient();

// export default async function Profile() {
//   const patronId = 1; 
//   const profile = await prisma.users.findUnique({
//     where: { UserId: UserId },
//   });

//   if (!profile) return <p>No profile found</p>;

//   return (
//     <div className="container py-4">
//       <h2 className="fw-bold mb-4">👤 My Profile</h2>
//       <ul className="list-group">
//         <li className="list-group-item"><strong>Name:</strong> {use.UserName} </li>

//         {/* <li className="list-group-item"><strong>Name:</strong> {profile.PatronFirstName} {profile.PatronLastName}</li> */}
//         {/* <li className="list-group-item"><strong>Department:</strong> {profile.PatronDepartment}</li> */}
//         {/* <li className="list-group-item"><strong>Semester:</strong> {profile.PatronSemester}</li> */}
//         {/* <li className="list-group-item"><strong>Enrollment:</strong> {profile.PatronEnrollmentNumber}</li> */}
//       </ul>
//     </div>
//   );
// }
