'use client'

import {UseractionDelete} from '@/app/action/UseractionDelete'

function DeleteButton({id}:{id:number}) {
  return (
<button onClick={()=>{UseractionDelete({id})}} >Delete</button>
  )
}

export default DeleteButton
