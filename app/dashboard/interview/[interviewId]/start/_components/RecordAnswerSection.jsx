"use client"
import { Button } from '/components/ui/button'
import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import Webcam from 'react-webcam'
import useSpeechToText from 'react-hook-speech-to-text';
import { Mic } from 'lucide-react'
import { toast } from 'sonner'
import { db } from '/utils/db'
import { UserAnswer } from '/utils/schema'
import { useUser } from '@clerk/nextjs'
import moment from 'moment'

function RecordAnswerSection({mockInterviewQuestion,activequestionindex,interviewData}) {
  const [userAnswer,setUserAnswer]=useState(' ')
  const {user}=useUser();
  const [loading,setLoading]=useState(false);
 
     const {
    error,
    interimResult,
    isRecording,
    results,
    startSpeechToText,
    stopSpeechToText,
    setResults



  } = useSpeechToText({
    continuous: true,
    useLegacyResults: false
  });

  useEffect(()=>{
    results.map((result)=>(
      setUserAnswer(prevAns=>prevAns+result?.transcript)
    ))

  },[results])
  


  const StartStopRecording=async()=>{
    if(isRecording){

      stopSpeechToText();

      // Check if we have the necessary data before proceeding
      if (!interviewData || !interviewData.mockId) {
        toast('Error: Interview data not loaded yet. Please wait and try again.');
        return;
      }

      if (!mockInterviewQuestion || !mockInterviewQuestion[activequestionindex]) {
        toast('Error: Question data not available');
        return;
      }

      try {
        const response = await fetch('/api/generate-feedback', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            question: mockInterviewQuestion[activequestionindex]?.question,
            userAnswer: userAnswer,
          }),
        });

        const result = await response.json();

        if (result.feedback) {
          console.log('Feedback:', result.feedback);

          // Save to database
          console.log('Attempting to save to database...');
          console.log('Data to insert:', {
            mockIdRef: interviewData.mockId,
            question: mockInterviewQuestion[activequestionindex]?.question,
            correctAns: mockInterviewQuestion[activequestionindex]?.answer,
            userAns: userAnswer,
            feedback: result.feedback?.feedback,
            rating: result.feedback?.rating,
            userEmail: user?.primaryEmailAddress?.emailAddress,
            createdAt: moment().format('DD-MM-YYYY'),
          });

          try {
            const resp = await db.insert(UserAnswer).values({
              mockIdRef: interviewData.mockId,
              question: mockInterviewQuestion[activequestionindex]?.question,
              correctAns: mockInterviewQuestion[activequestionindex]?.answer,
              userAns: userAnswer,
              feedback: result.feedback?.feedback,
              rating: result.feedback?.rating,
              userEmail: user?.primaryEmailAddress?.emailAddress,
              createdAt: moment().format('DD-MM-YYYY'),
            });

            console.log('Database insertion response:', resp);
            toast('User answer recorded successfully!');
            setUserAnswer('');
            setResults([]);
          } catch (dbError) {
            console.error('Database insertion error:', dbError);
            toast('Error: Failed to save answer to database');
          }

          toast('Answer saved successfully!');
        } else {
          toast('Error saving answer');
        }
      } catch (error) {
        console.error('Error:', error);
        toast('Error saving answer');
      }

    }

    else{
      startSpeechToText();
    }

  }



  return (
    <div className='flex items-center justify-center flex-col'>
    <div className='flex flex-col my-20 justify-center items-center bg-black rounded-lg p-5'>
        <Image src={'/webcam.png'} width={200} height={200} alt="webcamicon"
        className='absolute'/>
      <Webcam
       mirrored={true}
      style={{
        height:300,
        width:'200%',
        zIndex:10,
      }}
      />
     </div>
     <Button
     disabled={loading}
     variant="outline" className={`my-10 border-4 ${isRecording ? 'text-red-500 border-red-500' : 'text-blue-700 border-blue-700'}`} onClick={StartStopRecording}>
      
       <h2 className=' flex gap-2'>   {isRecording ? 'Stop Recording .....' : 'Record Answer '}     < Mic/></h2>

     </Button>
      {/* <h1>Recording: {isRecording.toString()}</h1> */}
      {/* {error && <p className="text-red-500">Error: {error}</p>}
      <ul>
        {results.map((result) => (
          <li key={result.timestamp}>{result.transcript}</li>
        ))}
        {interimResult && <li>{interimResult}</li>}
      </ul> */}
      <Button onClick={()=>console.log(userAnswer)}>Show User Answer</Button>
    </div>
  )
}

export default RecordAnswerSection
