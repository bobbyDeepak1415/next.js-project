
'use client'

type User={
name:string,
id:number
}

function FilterUsers({users}:{users:User[]}) {
  return (
    <div>

        <ul>
            {users.map((user:User)=>{
                return <li key={user.id}>{user.name}</li>
            })}
        </ul>
      
    </div>
  )
}

export default FilterUsers
