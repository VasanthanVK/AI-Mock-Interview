"use client"
import { UserButton } from '@clerk/nextjs'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import React, { useEffect } from 'react'


function Hearder() {

    const path=usePathname();
    useEffect(()=>{
        console.log(path)

    },[])
  return (
    <div className='flex p-4 items-center justify-between bg-secondary shadow-sm'>
      {/* <Image src={'/logo.svg'} width={160} height={100} alt="logo"/> */}
      {/* <ul className='flex gap-6'>
        <li className={`hover:text-primary hover:font-bold transition-all cursor-pointer ${path=='/dashboard'&&'text-primary font-bold'}`}>Dashboard</li>
        <li className={`hover:text-primary hover:font-bold transition-all cursor-pointer ${path=='/dashboard/Question'&&'text-primary font-bold'}`}>Question</li>
        <li className={`hover:text-primary hover:font-bold transition-all cursor-pointer ${path=='/dashboard/upgrade'&&'text-primary font-bold'}`}>Upgrade</li>
        <li className={`hover:text-primary hover:font-bold transition-all cursor-pointer ${path=='/dashboard/work'&&'text-primary font-bold'}`}>How it's Work</li>
      </ul> */}
      <h1 className='text-2xl font-bold text- tracking-wide text-shadow-lg' style={{textShadow:'2px 2px 6px rgba(0,0,0,0.5)'}}>AI-Mock Interview Platform</h1>
      <UserButton/> 
    </div>
  )
}

export default Hearder
