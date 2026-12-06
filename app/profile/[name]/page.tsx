import React from 'react'

const users=[
        {id:1,name:"bobby",email:"bobby.deepak@gmail.com",bio:"Loem ipsum dolor sit amet consectetur adipisicing elit. Provident, corporis!"},
        {id:2,name:"deepak",email:"deepak.deepak@gmail.com",bio:"Loem ipsum dolor sit amet consectetur adipisicing elit. Provident, corporis!"},
        {id:3,name:"Leo",email:"leo.deepak@gmail.com",bio:"Loem ipsum dolor sit amet consectetur adipisicing elit. Provident, corporis!"},
        {id:4,name:"King",email:"king.deepak@gmail.com",bio:"Loem ipsum dolor sit amet consectetur adipisicing elit. Provident, corporis!"},
    ]

    type ProfilePageProps={
        params:Promise<{name:string}>
    }


const page = async ({params}:ProfilePageProps) => {

    const pageParams=await params

    const username=pageParams.name


    const user=users.find((u)=>u.name===username)

    if(!user){
        return (
            <h2>No user Found...</h2>
        )
    }

  return (
    <div>
        <h2>Username: {user?.name}</h2>
      <h3>email: {user?.email}</h3>
      <p>Bio: {user?.bio}</p>
    </div>
  )
}

export default page
