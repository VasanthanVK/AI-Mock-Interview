"use client"
import { MockInterview } from '/utils/schema'
import React, { useEffect, useState } from 'react'
import { db } from '/utils/db'
import { eq } from 'drizzle-orm'
import Webcam from 'react-webcam'
import { Lightbulb, WebcamIcon } from 'lucide-react'
import { Button } from '/components/ui/button'
import Link from 'next/link'


//import React from 'react';

function Interview({params}) {
    const paramsData = React.use(params);

    const[interviewData,setInterviewData]=React.useState();
    const [webCamEnable,setWebCamEnable]=React.useState(false);
    console.log(interviewData+"hello")

    React.useEffect(()=>{
        console.log(paramsData.interviewId)
        GetInterviewDetails();
    },[])

      // used to get interview details by mockid/interview id
    const GetInterviewDetails=async()=>{
        try {
            console.log('Interview ID:', paramsData.interviewId);
            const result=await db.select().from(MockInterview)
            .where(eq(MockInterview.mockId,paramsData.interviewId))
            console.log('Fetched interview data:', result);
            if(result.length > 0) {
                setInterviewData(result[0])
                console.log('Set interviewData state:', result[0]);
            } else {
                console.warn('No interview data found for ID:', paramsData.interviewId);
            }
        } catch (error) {
            console.error('Error fetching interview data:', error);
        }
    }
  return (
    <div className='my-10 '>
      <h2 className='font-bold text-2xl'>Let's Get Started</h2>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-10'>
         <div className='flex flex-col my-5 gap-5 '>
          <div className=' flex flex-col p-5 rounded-lg border-4  gap-5'>
        <h2 className='text-lg'><strong>Job Role/Job Position:</strong><strong>{interviewData ? interviewData.jobPosition : 'Loading...'}</strong></h2>
        <h2 className='text-lg'><strong>Job Description/Tech Stack:</strong> <strong>{interviewData ? interviewData.jobDesc : 'Loading...'}</strong></h2>
        <h2 className='text-lg'><strong>Year Of Experience:</strong> <strong>{interviewData ? interviewData.jobExperience : 'Loading...'}</strong></h2>
        </div>
        <div className='p-5 border rounded-lg border-yellow-300 bg-yellow-100'>
          <h2 className='flex gap-2 items-center text-yellow-500'><Lightbulb/><strong>Information</strong></h2>
          <h2 className='mt-3 text-yellow-500'>{process.env.NEXT_PUBLIC_INFORMATION}</h2>
        </div>
      </div>

         <div >
       {webCamEnable? <Webcam 
       onUserMedia={()=>setWebCamEnable(true)}
       onUserMediaError={()=>setWebCamEnable(false)}
       mirrored={true}
       style={{
        height:300,
        width:300
       }}
       
       />:
       <>
        <WebcamIcon className='h-72 w-full my-7 p-20 bg-secondary rounded-lg border'/>
         <Button variant="ghost" className="w-full" onClick={()=>setWebCamEnable(true)}>Enable Web Cam and Microphone</Button>
         </>
         //1:52:25 youtube time
       }
      
      </div>
     
      </div>
      <div className='flex justify-end items-end'>
        <Link href={'/dashboard/interview/'+paramsData.interviewId+'/start'}>
      <Button >Start Interview</Button>
      </Link>
      </div>
     
      
    </div>
  )
}

export default Interview
