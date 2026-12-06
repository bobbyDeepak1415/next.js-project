'use client'
import React from 'react'

const Button = () => {
  return (
    <div>
      <button className='p-2 py-1 bg-slate-600 rounded-md m-1' onClick={()=>alert("button clicked")}>Click me</button>
    </div>
  )
}

export default Button
