import FilterUsers from '@/components/FilterUsers'
import React from 'react'


export default async function Coding_School(){


    const url="https://jsonplaceholder.typicode.com/users"

    const res=await fetch(url)

    const users=await res.json()
    

  return (
    <div>
      <h2>Coding school</h2>
      <FilterUsers users={users}/>
    </div>
  )
}

