import React from 'react'

type User={
    name:string,
    id:number
}
const FilterUsers = ({users}:{users:User[]}) => {
  return (
    <div>
      
      <ul>
        {users.map((user)=>(
            <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  )
}

export default FilterUsers
