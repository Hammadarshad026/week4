import React from 'react'
import { TbTools } from "react-icons/tb";

function Mycard({icon, text}) {
  return (

    <div className='bg-amber-50 flex flex-col h-[220px] w-[320px] rounded-xl px-4 py-4 items-center gap-5'>{icon}<p>{text}</p></div>


  )
}

export default Mycard