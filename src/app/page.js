import React from 'react'
import Image from "next/image";
import { FaFacebookSquare } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { TbTools } from "react-icons/tb";
import { FaBriefcaseMedical } from "react-icons/fa";
import { FaGears } from "react-icons/fa6";
import Mycard from '../components/Mycard';
import Header from '../components/Header';
import Section2 from '../components/Section2';


function johnwick() {
  return (
    <div className='bg-[#050522] text-white h-max-screen'>
      <Header
      obj1={"NEXT JS"}
      obj2={"cv"}
      />



      {/* section 2 main */}
      <div className=' flex flex-col mx-auto w-[48%] h-[80%] items-center pt-[3%] gap-5'>
        <h1 className='text-[rgb(150,197,238)] font-serif font-bold text-3xl'>John Wick</h1>
        <h3 className=' text-lg'>Actor and Artist</h3>
        <p>John Wick is a 2014 American neo-noir action thriller film directed by Chad.
          <br /> Stahelski (in his directorial debut) from a screenplay by Derek Kolstad.</p>
        <div className='flex gap-30 text-2xl py-[2%]'>
          <FaFacebookSquare />
          <FaYoutube />
          <FaLinkedin />
        </div >
        <div className=' flex w-[190px] h-[190px]'><img className='rounded-full' src="/image.png" alt="John Wick" /></div>
      </div>
      
      
      {/* section 3 */}
      <div className='  flex flex-col w-[90%] h-[screen] mx-auto pt-18 px-20 pb-13 gap-4'>
        <h1 className='text-lg font-serif font-bold'>Services I Offer</h1>
        <h3>Legendary assassin John Wick (Keanu Reeves) retired from his violent career after marrying the love of his life. Her sudden death leaves John in deep mourning. When sadistic mobster losef Tarasov (Alfie Allen) and his thugs steal John's prized car and kill the puppy that was a last gift from his wife, John unleashes the remorseless killing machine within and seeks vengeance. Meanwhile, losef's father (Michael Nyqvist)--John's former colleague puts a huge bounty on John's head.</h3>
        <div className='flex text-black mx-auto gap-10' >
          <Mycard 
          icon={<TbTools className='text-3xl' />}
          text={"Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti suscipit iure corporis temporibus ipsa exercitationem. nesciunt impedit modi, est quae harum eaque cumque provident sit maiores enim corrupti aspernatur dolores"}

           />
          <Mycard 
          icon={<FaBriefcaseMedical className='text-3xl' />}
          text={"Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti suscipit iure corporis temporibus ipsa exercitationem. nesciunt impedit modi, est quae harum eaque cumque provident sit maiores enim corrupti aspernatur dolores"}
          />
          
          <Mycard 
          icon={<FaGears className='text-3xl' />}
          text={"Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti suscipit iure corporis temporibus ipsa exercitationem. nesciunt impedit modi, est quae harum eaque cumque provident sit maiores enim corrupti aspernatur dolores"}
          />
          

        </div>
      </div>
      {/* last section */}
      <div className=' flex flex-col gap-4 mx-auto w-[80%] h-max-screen'>
        <h1 className='text-lg font-serif font-bold'>Services I Offer</h1>
        <h3>Legendary assassin John Wick (Keanu Reeves) retired from his violent career after marrying the love of his life. Her sudden death leaves John in deep mourning. When sadistic mobster losef Tarasov (Alfie Allen) and his thugs steal John's prized car and kill the puppy that was a last gift from his wife, John unleashes the remorseless killing machine within and seeks vengeance. Meanwhile, losef's father (Michael Nyqvist)--John's former colleague puts a huge bounty on John's head.</h3>
        <div className='  flex gap-2 h-[350px] w-[1000px] mx-auto'>
          <div><img className='rounded-lg' src="/img_1.png" alt="John Wick" /></div>
          <div><img className='rounded-lg' src="/img_2.png" alt="John Wick" /></div>
        </div>
        <div className='  flex gap-2 h-[350px] w-[1000px] mx-auto'>
          <div><img className='rounded-lg' src="/img_3.png" alt="John Wick" /></div>
          <div><img className='rounded-lg' src="/img_4.png" alt="John Wick" /></div>
        </div>
        <div className=' flex gap-2 h-[350px] w-[1000px] mx-auto'>
          <div><img className='rounded-lg' src="/img_5.png" alt="John Wick" /></div>
          <div><img className='rounded-lg' src="/img_6.png" alt="John Wick" /></div>
        </div>
      </div>



    </div>
  )
}

export default johnwick