'use server'

import { revalidatePath } from "next/cache";
import { PrismaClient } from "../generated/prisma"
import { redirect } from "next/navigation";

async function UseractionDelete({id}:{id:number}) {
    const prisma = new PrismaClient();
    await prisma.users.delete({where:{UserId:id}});
    revalidatePath('/users')
}

async function UseractionAdd(formData:FormData) {
    const prisma = new PrismaClient();
    const data = {
        UserName:formData.get("UserName") as string,
        Password:formData.get("Password") as string,
        UserMobile:formData.get("UserMobile") as string    
    }
    await prisma.users.create({data:data});
    redirect('/users')
}

async function UseractionEdit(formData:FormData) {
    const prisma = new PrismaClient();
    const id = parseInt(formData.get("UserId") as string)
    const data = {
        UserName:formData.get("UserName") as string,
        Password:formData.get("Password") as string,
        UserMobile:formData.get("UserMobile") as string    
    }
    await prisma.users.update({where:{UserId:id},data:data});
    redirect('/users')
}


export  {UseractionDelete,UseractionAdd,UseractionEdit}