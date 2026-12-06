type CardProps={
    title:string,
    price:number
}

export default function Card({title,price}:CardProps){

return(
    <div className="h-[50%] w-[30%] p-2 m-1.5 rounded-md bg-gray-600">
        <h2>{title}</h2>
        <p>{price}</p>
    </div>
)

}