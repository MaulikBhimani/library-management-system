// import { promises } from 'dns'
import { PrismaClient } from '@/app/generated/prisma';
import Link from 'next/link';
import React from 'react'

async function userbyId({ params }: { params: Promise< { id: string } >}) {
const {id} = await params;
const prisma = new PrismaClient();
const data = await prisma.users.findUnique({where:{UserId:parseInt(id)}});
return (
    <>
   <table className="table table-bordered border-black" style={{width:'auto'}}>
        <tbody>
            <tr>
                <td>{data?.UserId}</td>
                <td>{data?.UserName}</td>
                <td>{data?.Password}</td>
                <td>{data?.UserMobile}</td>
                <td><Link href={'/users/edit/'+id} >Edit</Link></td>

            </tr>
        </tbody>
    </table>
    <Link href='/users'>back</Link>
    </>
  )
}

export default userbyId