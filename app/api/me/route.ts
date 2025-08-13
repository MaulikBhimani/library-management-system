import { cookies } from "next/headers";
import { PrismaClient } from "@/app/generated/prisma";

const prisma = new PrismaClient();

export async function GET() {
  const cookieStore = await cookies();
  const userId = cookieStore.get("userId")?.value;

  if (!userId) return Response.json({ user: null });

  const user = await prisma.users.findUnique({
    where: { UserId: Number(userId) },
    include: { user_types: true },
  });

  if (!user) return Response.json({ user: null });

  return Response.json({
    user: {
      name: user.UserName,
      role: user.user_types.UserTypeName,
    },
  });
}
