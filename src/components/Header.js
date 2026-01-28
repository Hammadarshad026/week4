import React from 'react'

function Header({obj1, obj2}) {
  return (
    <header className='flex  justify-between px-[80px] py-[20px]'>
        <span>{obj1}</span>
        <button className='bg-[#2ca4c9] px-[35px] py-[3px] rounded-[8px] hover:bg-[rgb(21,6,105)]'>{obj2}</button>
      </header>
  )
}

export default Header