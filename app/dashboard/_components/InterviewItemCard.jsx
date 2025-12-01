import { Button } from '/components/ui/button'
import { Inter } from 'next/font/google'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import React from 'react'

function InterviewItemCard({Interview}) {

    const router=useRouter();
    const onStart=()=>{
        router.push('/dashboard/interview/'+Interview?.mockId)
    }  
    const onFeedbackPress=()=>{
        router.push('/dashboard/interview/'+Interview.mockId+'/feedback')
    }
return (
    <div className='border shadow-sm rounded-b-lg p-3 mt-8'>
      <h2 className='font-bold text-primary'>{Interview?.jobPosition}</h2>
      <h2 className='text-sm text-gray-500'>{Interview.jobExperience}  Years of Experience</h2>
      <h2 className='text-xs text-gray-400'>Created At:{Interview.createdAt}</h2>
      <div className='flex justify-between mt-2 gap-5'>
        
        <Button  size='sm' variant='outline' onClick={(onFeedbackPress)} >Feedback</Button>
        
        <Button size='sm' 
        onClick={(onStart)}
        >Start</Button>
      </div>
    </div>
  )
}

export default InterviewItemCard
