
// import { Button } from '@/components/ui/button'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

function Welcome() {
  return (
    <div>
       <nav className="flex w-full items-center justify-between border-t border-b border-neutral-200 px-4 py-4 dark:border-neutral-800">
      <div className="flex items-center gap-2">
       {/* <Image src={'Logo.svg'} alt='logo' width={200} height={200}/> */}
       <h1 className='text-2xl font-bold text- tracking-wide text-shadow-lg' style={{textShadow:'2px 2px 6px rgba(0,0,0,0.5)'}}>AI-Mock Interview Platform</h1>
        {/* <h1 className="text-base font-bold md:text-2xl">Aceternity UI</h1> */}
      </div>
      <Link href={'/dashboard'}>
      <button size={'lg'} className='bg-black hover:bg-gray-900 text-white font-bold py-2  px-4 rounded' >
        Login
      </button>
      </Link>
    </nav>
    </div>
  )
}

export default Welcome
