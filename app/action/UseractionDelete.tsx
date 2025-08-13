// 'use server'

// import { revalidatePath } from "next/cache";
// import { PrismaClient } from "../generated/prisma"
// import { redirect } from "next/navigation";
// const prisma = new PrismaClient();


// async function UseractionDelete({id}:{id:number}) {
//     const prisma = new PrismaClient();
//     await prisma.items.delete({where:{ItemId:id}});
//     revalidatePath('/')
// }


// async function ItemactionAdd(formData: FormData) {
//   const prisma = new PrismaClient();

//   const data = {
//     ItemTitle: formData.get("ItemTitle") as string,
//     ItemAuthor: formData.get("ItemAuthor") as string,
//     ItemType: formData.get("ItemType") as string,
//     ItemPrice: formData.get("ItemPrice") as string, // ✅ String because schema expects String
//     ItemQuantity: formData.get("TotalCopies") as string, // ✅ String
//     ItemDescription: formData.get("ItemDescription") as string,
//   };
// await prisma.items.create({data:data})
//   redirect("/admin");
// }

// async function UseractionEdit(formData: FormData) {
//   // Fix: Name must match the form's hidden input name
//   const id = parseInt(formData.get('ItemID') as string);

//   const data = {
//     ItemTitle: formData.get('ItemTitle') as string,
//     ItemAuthor: formData.get('ItemAuthor') as string,
//     ItemType: formData.get('ItemType') as string,
//     ItemPrice: formData.get('ItemPrice') as string,
//     ItemQuantity: formData.get('ItemQuantity') as string,
//     ItemDescription: formData.get('ItemDescription') as string,
//   };

//   await prisma.items.update({
//     where: { ItemId: id },
//     data: data,
//   });

//   redirect('/admin');
// }

// // export  {UseractionDelete,ItemactionAdd,updateBook}

// // 'use server';
// // import { PrismaClient } from '@/app/generated/prisma';
// // import { redirect } from 'next/navigation';

// // const prisma = new PrismaClient();

//  async function borrowAction(formData: FormData) {
//   const id = parseInt(formData.get('ItemTranID') as string);
//   const patronId = 1; // ✅ Replace with session user ID
//   await prisma.item_tran.update({
//     where: { ItemTranID: id },
//     data: { BorrowedBy: patronId, IsAvailable: false },
//   });
//   redirect('/student/books');
// }


//  async function returnAction(formData: FormData) {
//   const id = parseInt(formData.get('ItemTranID') as string);
//   await prisma.item_tran.update({
//     where: { ItemTranID: id },
//     data: { BorrowedBy: null, IsAvailable: true },
//   });
//   redirect('/student/books');
// }


// export  {UseractionDelete,ItemactionAdd,UseractionEdit,borrowAction,returnAction}

'use server';

import { revalidatePath } from "next/cache";
import { PrismaClient } from "../generated/prisma";
import { redirect } from "next/navigation";

const prisma = new PrismaClient();

/**
 * Delete a book by ID
 */
async function UseractionDelete({ id }: { id: number }) {
  await prisma.items.delete({ where: { ItemId: id } });
  revalidatePath('/');
}

/**
 * Add a new book with copies in `item_tran`
 */
async function ItemactionAdd(formData: FormData) {
  const data = {
    ItemTitle: formData.get("ItemTitle") as string,
    ItemAuthor: formData.get("ItemAuthor") as string,
    ItemType: formData.get("ItemType") as string,
    ItemPrice: formData.get("ItemPrice") as string, // Schema expects String
    ItemQuantity: formData.get("TotalCopies") as string, // Schema expects String
    ItemDescription: formData.get("ItemDescription") as string,
  };

  // ✅ Create item
  const newItem = await prisma.items.create({ data });

  // ✅ Create multiple copies in item_tran
  const totalCopies = parseInt(data.ItemQuantity);
  const copies = Array.from({ length: totalCopies }).map(() => ({
    ItemID: newItem.ItemId,
    IsAvailable: true,
    IsVisible: true,
    ItemAssignedTo: false,
  }));

  await prisma.item_tran.createMany({ data: copies });

  redirect("/admin");
}

/**
 * Edit an existing book
 */
async function UseractionEdit(formData: FormData) {
  const id = parseInt(formData.get('ItemID') as string);

  const data = {
    ItemTitle: formData.get('ItemTitle') as string,
    ItemAuthor: formData.get('ItemAuthor') as string,
    ItemType: formData.get('ItemType') as string,
    ItemPrice: formData.get('ItemPrice') as string,
    ItemQuantity: formData.get('ItemQuantity') as string,
    ItemDescription: formData.get('ItemDescription') as string,
  };

  await prisma.items.update({
    where: { ItemId: id },
    data: data,
  });

  redirect('/admin');
}

/**
 * Borrow a book (Update item_tran)
 */
async function borrowAction(formData: FormData) {
  const id = parseInt(formData.get('ItemTranID') as string);
  const patronId = 1; // ✅ Replace with session user ID later
  await prisma.item_tran.update({
    where: { ItemTranID: id },
    data: { BorrowedBy: patronId, IsAvailable: false },
  });
  redirect('/student/books');
}

/**
 * Return a book (Update item_tran)
 */
async function returnAction(formData: FormData) {
  const id = parseInt(formData.get('ItemTranID') as string);
  await prisma.item_tran.update({
    where: { ItemTranID: id },
    data: { BorrowedBy: null, IsAvailable: true },
  });
  redirect('/student/books');
}

export {
  UseractionDelete,
  ItemactionAdd,
  UseractionEdit,
  borrowAction,
  returnAction
};
