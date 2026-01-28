import React from 'react'

function Section2({Name, profession , Intro, icon}) {
  return (
    <div className=' flex flex-col mx-auto w-[48%] h-[80%] items-center pt-[3%] gap-5'>
        <h1 className='text-[rgb(150,197,238)] font-serif font-bold text-3xl'>{Name}</h1>
        <h3 className=' text-lg'>{profession}</h3>
        <p>{Intro}</p>
        <div className='flex gap-30 text-2xl py-[2%]'>
          {icon}
        </div >
        <div className=' flex w-[190px] h-[190px]'><img className='rounded-full' src={""} alt="John Wick" /></div>
      </div>

  )
}

export default Section2