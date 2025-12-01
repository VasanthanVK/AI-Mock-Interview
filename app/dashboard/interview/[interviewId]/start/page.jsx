"use client"
import React, { useEffect, useState } from 'react'
import { db } from '/utils/db';
import { MockInterview } from '/utils/schema';
import {eq} from 'drizzle-orm';
import QuestionsSection from './_components/QuestionsSection';
import dynamic from 'next/dynamic';
import { Button } from '/components/ui/button';
import Link from 'next/link';


const RecordAnswerSection = dynamic(() => import('./_components/RecordAnswerSection'), { ssr: false });

function StartInterview({params}) {
  const unwrappedParams = React.use(params);

  const [interviewData,setInterviewData]=useState();
  const[MockInterviewquestion,setMockInterviewQuestion]=useState();
  const [activequestionindex,setActiveQuestionIndex]=useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(()=>{
      GetInterviewDetails();
  },[])

  // used to get interview details by mockid/interview id
  const GetInterviewDetails=async()=>{
      try {
          setLoading(true);
          setError(null);
          console.log('Interview ID:', unwrappedParams.interviewId);
          const result=await db.select().from(MockInterview)
          .where(eq(MockInterview.mockId,unwrappedParams.interviewId))
          console.log('Fetched interview data:', result);
          if(result.length > 0) {
              setInterviewData(result[0])
              console.log('Set interviewData state:', result[0]);
              try {
                  const jsonMockResp=JSON.parse(result[0].jsonMockResp)
                  console.log('Parsed JSON:', jsonMockResp)
                  setMockInterviewQuestion(jsonMockResp);
              } catch (parseError) {
                  console.error('Error parsing JSON:', parseError);
                  setError('Invalid JSON data in interview response.');
              }
          } else {
              console.warn('No interview data found for ID:', unwrappedParams.interviewId);
              setError('No interview data found for the given ID.');
          }
      } catch (error) {
          console.error('Error fetching interview data:', error);
          setError('Failed to fetch interview data. Please try again.');
      } finally {
          setLoading(false);
      }
  }

  React.useEffect(() => {
    console.log('jsonMockQuestion state:', MockInterviewquestion);
  }, [MockInterviewquestion]);

  if (loading) {
    return <div className="flex justify-center items-center h-screen">Loading interview questions...</div>;
  }

  if (error) {
    return <div className="flex justify-center items-center h-screen text-red-500">{error}</div>;
  }

  return(
    <div>
       <div className='grid grid-cols-1 md:grid-cols-2 gap-10'>
        {/* question */}
        <QuestionsSection mockInterviewQuestion={MockInterviewquestion}
        activequestionindex={activequestionindex}
        />

        {/* video /audio */}
        <RecordAnswerSection
        mockInterviewQuestion={MockInterviewquestion}
        activequestionindex={activequestionindex}
        interviewData={interviewData}
        />

       </div>
       <div className='flex justify-end gap-10 mt-6 mr-15' >
       {activequestionindex>0&&
        <Button onClick={()=>setActiveQuestionIndex(activequestionindex-1)}>Previous Question</Button>}
         {activequestionindex!=MockInterviewquestion?.length-1&& 
         <Button onClick={()=>setActiveQuestionIndex(activequestionindex+1)} >Next Question</Button>}
         {activequestionindex==MockInterviewquestion?.length-1&&
          <Link href={'/dashboard/interview/'+interviewData?.mockId+"/feedback"}>
          <Button>End Interview</Button>
          </Link>}
       </div>
    </div>
  )
}

export default StartInterview

