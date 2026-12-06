'use client'
import React, { useState } from 'react'


type User={
    name:string,
    id:number
}
const FilterUsers = ({users}:{users:User[]}) => {

    const [item,setItem]=useState("")

const filterNames=users.filter((u)=>u.name.toLowerCase().includes(item.toLowerCase()))

  return (
    <div>
        <input type='text' className='border' value={item} onChange={(e)=>setItem(e.target.value)}/>
      
      <ul>
        {filterNames.map((user:User)=>(
            <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  )
}

export default FilterUsers
