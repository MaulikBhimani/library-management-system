import React from 'react'
import {  PrismaClient } from '../generated/prisma'
import Link from 'next/link';
import DeleteButton  from "@/app/ui/DeleteButton";
async function GetallUsers() {
    const prisma = new PrismaClient();
    const data = await prisma.users.findMany();

  return (
<>
    <table className="table table-bordered border-black" style={{width:'auto'}}>
        <tbody>
          {
              data.map((u:any)=>{
                  return(
                      <tr>
                          <td>{u.UserId}</td>
                          <td>{u.UserName}</td>
                          <td>{u.Password}</td>
                          <td>{u.UserMobile}</td>
                          <td><Link href={'/users/'+u.UserId} >show more</Link></td>
                          <td><DeleteButton  id={parseInt(u.UserId)} /></td>
                          <td><Link href={'/users/edit/'+u.UserId} >Edit</Link></td>
                      </tr>
                  )
                })
            }
        </tbody>
    </table>
     <button><Link href='/users/add'>add</Link></button>
            </>
    )
}

export default GetallUsers