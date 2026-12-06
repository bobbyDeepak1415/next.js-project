import React from 'react'


type Coding_SchoolProps={
    users:Promise<{id:string,name:string}>
}

export default async function Coding_School(){

    const url="https://jsonplaceholder.typicode.com/users"

    const res=await fetch(url)

    const users=res.json()

    

  return (
    <div>
      <h2>Coding school</h2>

    </div>
  )
}

