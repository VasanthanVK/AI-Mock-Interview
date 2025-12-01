"use client"
import {db} from '/utils/db'
import {eq} from 'drizzle-orm'
import { UserAnswer } from '/utils/schema'
import React, { useEffect, useState, } from 'react'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "/components/ui/collapsible"
import { ChevronsUpDown } from 'lucide-react'
import { Button } from '/components/ui/button'
import { useRouter } from 'next/navigation'

function Feedback({params}) {

    const [feedbackList,setfeedbackList]=useState([]);
    const router=useRouter()

    useEffect(()=>{
        GetFeedback();
    },[])

    const GetFeedback=async()=>{
        const result=await db.select().from(UserAnswer).where(eq(UserAnswer.mockIdRef, params.interviewId)).orderBy(UserAnswer.id);
        console.log(result);
        setfeedbackList(result);
        // console.log("Feedback Results:")
        // result.forEach((item, index) => {
        //     console.log(`Question ${index + 1}: ${item.question}`)
        //     console.log(`Your Answer: ${item.userAns}`)
        //     console.log(`Correct Answer: ${item.correctAns}`)
        //     console.log(`Feedback: ${item.feedback}`)
        //     console.log(`Rating: ${item.rating}`)
        //     console.log("---")


    }

    const calculateOverallRating = () => {
        if (feedbackList.length === 0) return 0;
        const total = feedbackList.reduce((sum, item) => {
            const ratingMatch = item.rating.match(/(\d+)\/10/);
            return sum + (ratingMatch ? parseInt(ratingMatch[1], 10) : 0);
        }, 0);
        return Math.round(total / feedbackList.length);
    };
  return (
    <div className='p-10'>
        

        {feedbackList?.length==0?
        <h2 className='font-bold text-xl text-gray-500'>No Interview Feedback Record Found </h2>:
        <>
        <h2 className='text-2xl font-bold text-green-500'>Congratulation</h2>
        <h2 className='font-bold text-2xl'>Here is your interview feedback</h2>
        <h2 className='text-purple-500 text-lg my-3'>Your overall interview rating: <strong>{calculateOverallRating()}/10</strong></h2>
        <h2 className='text-sm text-gray-500'>Find below interview questions with correct answer, Your answer and feedback for improvement</h2> 
        {feedbackList&&feedbackList.map((item,index)=>(
            <Collapsible key={index}className='mt-7' >
            <CollapsibleTrigger className='p-2 bg-secondary rounded-b-lg flex justify-between my-2 text-left gap-7 w-full ' >
            {item.question}<ChevronsUpDown className='h-5 w-5' />
            </CollapsibleTrigger>
            <CollapsibleContent>
             <div className='flex flex-col gap-2'>
                <h2 className='text-red-500 p-2 border rounded-b-lg'><strong>Rating : </strong>{item.rating}</h2>
                <h2 className='p-2 border rounded-b-lg bg-red-50 text-sm text-red-900'><strong>Your Answer : </strong>{item.userAns}</h2>
                <h2 className='p-2 border rounded-b-lg bg-green-50 text-sm text-green-900'><strong>Correct Answer : </strong>{item.correctAns}</h2>
                <h2 className='p-2 border rounded-b-lg bg-blue-50 text-sm text-blue-900'><strong>Feedback : </strong>{item.feedback}</h2>
             </div>
             </CollapsibleContent>
             </Collapsible>

        ))} 
        </>}

        <Button onClick={()=>router.replace('/dashboard')} className={'mt-15'}>Go Home </Button>
    </div>
  )
}

export default Feedback

// 3:35:32 pricing