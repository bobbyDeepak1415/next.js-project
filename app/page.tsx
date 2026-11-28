'use client'

import { useState } from "react";
import generateTextAction from "./actions/aiAction";
export default function Home() {

  const [prompt,setPrompt]=useState<string>("")

  return (
    <main className="flex w-screen h-screen items-center justify-between py-6 px-6">

   <div className="input-area fixed  bottom-6 w-full px-24 py-2 flex items-center justify-between">
<input value={prompt} onChange={(e)=>setPrompt(e.target.value)} className="border p-2 rounded-md w-[80%]"/>
<button className="text-white p-2 cursor-pointer hover:scale-110 ease-in-out rounded-md ml-4 bg-neutral-700 px-4">Send</button>
   </div>

    </main>
  );
}
