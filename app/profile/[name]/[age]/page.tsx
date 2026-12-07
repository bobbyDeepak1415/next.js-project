import React from 'react'


const users=[
        {id:1,name:"bobby",age:30,email:"bobby.deepak@gmail.com",bio:"Loem ipsum dolor sit amet consectetur adipisicing elit. Provident, corporis!"},
        {id:2,name:"deepak",age:20,email:"deepak.deepakkk@gmail.com",bio:"Loem ipsum dolor sit amet consectetur adipisicing elit. Provident, corporis!"},
        {id:3,name:"Leo",age:40,email:"leo.deepak@gmail.com",bio:"Loem ipsum dolor sit amet consectetur adipisicing elit. Provident, corporis!"},
        {id:4,name:"King",age:50,email:"king.deepak@gmail.com",bio:"Loem ipsum dolor sit amet consectetur adipisicing elit. Provident, corporis!"},
    ]


    type ProfilePageAgeProps={
        params:Promise<{name:string,age:number}>
    }

export default async function ProfilePageAge({params}:ProfilePageAgeProps) {
  

    const pageparams=await params
    const username=pageparams.name
    const userage=pageparams.age

    const user=users.find((u)=>u.name===username && u.age.toString()===userage.toString())

    return (
    <div>
      <h2>{user?.name}'s Profile</h2>
<h3>Email: {user?.email}</h3>
<p>Bio: {user?.bio}</p>
    </div>
  )
}
