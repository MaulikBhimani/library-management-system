import { NextResponse } from "next/server";
import { PrismaClient } from "@/app/generated/prisma";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const ItemTitle = formData.get("ItemTitle") as string;
    const ItemAuthor = formData.get("ItemAuthor") as string;
    const ItemType = formData.get("ItemType") as string;
    const ItemPrice = formData.get("ItemPrice") as string;
    const ItemDescription = (formData.get("ItemDescription") as string) || "";
    const ItemQuantity = parseInt(formData.get("ItemQuantity") as string);

    if (!ItemTitle || !ItemAuthor || !ItemType || !ItemPrice || !ItemQuantity) {
      return NextResponse.json({ message: "All fields are required." }, { status: 400 });
    }

    // 1️⃣ Insert into items table
    const newItem = await prisma.items.create({
      data: {
        ItemTitle,
        ItemAuthor,
        ItemType,
        ItemPrice,
        ItemDescription,
        ItemQuantity: ItemQuantity.toString(),
      },
    });

    // 2️⃣ Insert multiple copies in item_tran table
    const copies = Array.from({ length: ItemQuantity }).map(() => ({
      ItemID: newItem.ItemId,
      IsAvailable: true,
      IsVisible: true,
      ItemAssignedTo: false,
    }));

    await prisma.item_tran.createMany({ data: copies });

    return NextResponse.json({ message: "Book added successfully!" }, { status: 200 });
  } catch (error) {
    console.error("Add Book Error:", error);
    return NextResponse.json({ message: "Error adding book." }, { status: 500 });
  }
}
