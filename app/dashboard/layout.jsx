import React from 'react'
import Hearder from './_components/Hearder'

function DashboardLayout({children}) {
  return (
    <div>
      <Hearder/>
      <div className='mx-5 md:mx-20 lg:mx-36'>
        {children}
      </div>
    </div>
  )
}

export default DashboardLayout
