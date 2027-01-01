"use client"


import { div, section } from 'motion/react-client';
import React from 'react';
import { motion } from "motion/react";
import Image from 'next/image';
import dejong from '../public/dejong.jpg'


const Hero = () => {
    return (
        <section
      id="home"
      className="min-h-screen bg-black px-4 pt-28 text-white sm:pt-32"
    >
      {/* your hero content */}
      <div className="relative h-[420px] w-full max-w-md mx-auto">
      {/* card3 */}
      {/* Back Card (Top-Left) */}
      <div className="absolute top-0 left-0 h-80 w-64 rounded-2xl border border-violet-600 p-6 backdrop-blur-md shadow-lg">
        {/* card1 */}
      </div>

        <div className="relative top-0 left-0 h-80 w-64 rounded-2xl border border-violet-600 p-6 backdrop-blur-md shadow-lg rotate-45">
        {/* card2 */}
      </div>

         <div className="absolute top-0 left-0 h-80 w-64 rounded-2xl border border-violet-600 p-6 backdrop-blur-md shadow-lg rotate-200">
        {/* card3 */}
      </div>

  



 <motion.div className="absolute top-0 left-0 h-80 w-64 rounded-2xl border border-violet-600 p-6 backdrop-blur-md shadow-lg bg-violet-600/30 overflow-hidden "
             initial={{
              opacity:0,scale:0.9
             }}
             animate={{
              opacity:1,scale:1,y:[0,-4,0] }}
              transition={{
                duration:3,
                delay:0.2,
                y:{duration:1,repeat:Infinity, ease:"easeInOut"}
              }}
             
             >


<div className="relative w-64 h-48 overflow-hidden rounded-lg">
 <div className="relative h-48 w-full overflow-hidden rounded-lg">
  <Image
    src="/dejong.jpg"
    alt="My profile photo"
    fill
    sizes="256px"
    className="object-cover"
    preload
  />
</div>
</div>  
      </motion.div>


    
    </div>

    {/* right section */}
    {/* introduction text section */}
    <p>আস-সালামু আলাইকুম</p>
    <motion.p className='font-bold '
      initial={{
        y:-20,
        opacity:0,
      }}
      animate={{
        y:0,
        opacity:1
      }}
      transition={{
        duration:0.7
      }} >আমি,
      <span className="text-violet-600">তানভির</span>
      </motion.p>
      <motion.h1 className='font-bold '
      initial={{
        y:-20,
        opacity:0,
      }}
      animate={{
        y:0,
        opacity:1
      }}
      transition={{
        duration:1.5
      }}>  ওয়েব ডেভেলপার </motion.h1>
      <motion.p 
      className='font-bold '
      initial={{
        y:-20,
        opacity:0,
      }}
      animate={{
        y:0,
        opacity:1
      }}
      transition={{
        duration:2
      }}>আমি একজন ফুল-স্ট্যাক ওয়েব ডেভেলপার, যিনি ক্লিন কোড এবং আধুনিক প্রযুক্তির সমন্বয়ে কার্যকর ওয়েব সমাধান তৈরি করতে ভালোবাসেন। আমার মূল ভিশন হলো আধুনিক ওয়েব টেকনোলজিকে কাজে লাগিয়ে বিশুদ্ধ ইসলামিক জ্ঞান ও দাওয়াহ সবার কাছে সহজলভ্য করে তোলা এবং ডিজিটাল মাধ্যমে দ্বীনের খেদমত করা।
      </motion.p>
 



      
    </section>

   

)
}

export default Hero;

