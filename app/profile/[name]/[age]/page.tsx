

const users=[
        {id:1,name:"bobby",email:"bobby.deepak@gmail.com",bio:"Loem ipsum dolor sit amet consectetur adipisicing elit. Provident, corporis!",age:20},
        {id:2,name:"bobby",email:"deepak.deepak@gmail.com",bio:"Loem ipsum dolor sit amet consectetur adipisicing elit. Provident, corporis!",age:30},
        {id:3,name:"bobby",email:"leo.deepak@gmail.com",bio:"Loem ipsum dolor sit amet consectetur adipisicing elit. Provident, corporis!",age:40},
        {id:4,name:"King",email:"king.deepak@gmail.com",bio:"Loem ipsum dolor sit amet consectetur adipisicing elit. Provident, corporis!",age:50},
    ]


    type ProfileAgePageProps={
params:Promise<{name:string,age:number}>
    }

export default async function ProfileAgePage({params}:ProfileAgePageProps){
   
    const pageparams=await params
   
    const username=pageparams.name
    const userage=pageparams.age
    const user=users.find((u)=>u.name===username && u.age.toString()===userage.toString())

    if(!user){
        return (
            <div>
                <h2>User not found...</h2>
            </div>
        )
    }

    return (
        <div>
            <h2>Name: {user?.name}</h2>
            <h3>email: {user?.email}</h3>
            <p>Bio: {user?.bio}</p>
        </div>
    )
}