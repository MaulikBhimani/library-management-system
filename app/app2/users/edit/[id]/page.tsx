import { UseractionEdit } from '@/app/action/UseractionDelete'
import { PrismaClient } from '@/app/generated/prisma';
import React from 'react'

async function userEdit({params}:{params:Promise<{id:string}>}) {
 const {id} = await params;
 const prisma = new PrismaClient();
 const data = await prisma.users.findUnique({where:{UserId:parseInt(id)}});
    return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh' // full page height
    }}>
      <form style={{ width: '400px' }} action={UseractionEdit}>
        <fieldset>
          <legend>Edit User </legend>
          
          
          <div className="mb-3">
            {/* <label className="form-label">UserId</label> */}
            <input type="hidden" id="UserId" name='UserId' value={id} className="form-control" />
          </div>

          <div className="mb-3">
            <label className="form-label">UserName</label>
            <input type="text" id="UserName" name='UserName'  className="form-control" defaultValue={data?.UserName}/>
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input type="text" id="Password" name='Password' className="form-control" defaultValue={data?.Password}/>
          </div>
          <div className="mb-3">
            <label className="form-label">UserMobile</label>
            <input type="text" id="UserMobile" name='UserMobile' className="form-control" defaultValue={data?.UserMobile}/>
          </div>

          <button type="submit" className="btn btn-primary w-100">Submit</button>
        </fieldset>
      </form>
    </div>
  )
}

export default userEdit