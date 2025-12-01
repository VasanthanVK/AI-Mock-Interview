"use client"
import { db } from '/utils/db';
import { MockInterview } from '/utils/schema';
import { useUser } from '@clerk/nextjs'
import { desc, eq } from 'drizzle-orm';
import React, { useEffect, useState } from 'react'
import Interview from '../interview/[interviewId]/page';
import InterviewItemCard from './InterviewItemCard';

function InterviewList() {

    const {user}=useUser();
    const [InterviewList,setInterviewList]=useState([])

    useEffect(()=>{
        user&&GetInterviewList()

    },[user])
    const GetInterviewList=async()=>{
        const result= await db.select()
        .from(MockInterview)
        // .where(eq(MockInterview.jobDesc,user?.primaryEmailAddress?.emailAddress))
        // .orderBy(desc(MockInterview.id));

        console.log(result);
        setInterviewList(result);

    }
  return (
    <div>
      <h2 className='font-medium text-lg'>Previous Mock Interview</h2>
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 my-5'>
        {InterviewList&&InterviewList.map((Interview,index)=>(
            <InterviewItemCard 
            Interview={Interview}
            key={index}/>

        ))}
      </div>
    </div>
  )
}

export default InterviewList
