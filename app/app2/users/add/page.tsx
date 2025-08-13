// import React from 'react'

// function adduser() {
//   return (
//     <>
//         <form >
//   <fieldset style={{width:'50 px' , alignItems:'center'}}>
//     <legend>Add User Here</legend>
//     <div className="mb-3">
//       <label  className="form-label">UserId</label>
//       <input type="text" id="UserId" className="form-control"/>
//     </div>
//     <div className="mb-3">
//       <label  className="form-label">UserName</label>
//       <input type="text" id="UserName" className="form-control"/>
//     </div>
//     <div className="mb-3">
//       <label  className="form-label">Password</label>
//       <input type="text" id="Password" className="form-control"/>
//     </div>
//     <div className="mb-3">
//       <label  className="form-label">UserMobile</label>
//       <input type="text" id="UserMobile" className="form-control"/>
//     </div>
    
//     <button type="submit" className="btn btn-primary">Submit</button>
//   </fieldset>
// </form>
//     </>
//   )
// }

// export default adduser

import { UseractionAdd } from '@/app/action/UseractionDelete'
import React from 'react'

function AddUser() {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh' // full page height
    }}>
      <form style={{ width: '400px' }} action={UseractionAdd}>
        <fieldset>
          <legend>Add User Here</legend>
          <div className="mb-3">
            <label className="form-label">UserName</label>
            <input type="text" id="UserName" name='UserName'  className="form-control" />
          </div>
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input type="password" id="Password" name='Password' className="form-control" />
          </div>
          <div className="mb-3">
            <label className="form-label">UserMobile</label>
            <input type="text" id="UserMobile" name='UserMobile' className="form-control" />
          </div>

          <button type="submit" className="btn btn-primary w-100">Submit</button>
        </fieldset>
      </form>
    </div>
  )
}

export default AddUser
