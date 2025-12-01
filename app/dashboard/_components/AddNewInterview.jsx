"use client"
import React, { useState } from 'react'
import { useUser } from '@clerk/nextjs'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '/components/ui/dialog'
import { Button } from '/components/ui/button'
import { Input } from '/components/ui/input'
import { Textarea } from '/components/ui/textarea'
import { LoaderCircle } from 'lucide-react'
import moment from 'moment'
import { useRouter } from 'next/navigation'

function AddNewInterview() {
    const router = useRouter();
    const [openDailog,setOpenDialog]=useState(false)
    const [jobPosition,setJobPosition]=useState();
    const [jobDesc,setJobDesc]=useState();
    const [jobExperience,setJobExperience]=useState();
    const [loading,setLoading]=useState(false);
    const[jsonResponse,SetJsonResponse]=useState([]);
    const [errorMessage, setErrorMessage] = useState('');
    const { user } = useUser();
    
   

    const onSubmit=async(e)=>{
      e.preventDefault();
      setLoading(true);
      setErrorMessage('');
      let retryMessage = '';
      const maxRetries = 3;
      let attempt = 0;
      let success = false;
      let data = null;

      while (attempt < maxRetries && !success) {
        try {
          const response = await fetch('/api/interview-questions', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              jobPosition,
              jobDesc,
              jobExperience,
              questionCount: process.env.NEXT_PUBLIC_INTERVIEW_QUESTION_COUNT || '5',
              createdBy: user?.emailAddresses?.[0]?.emailAddress || 'unknown',
            }),
          });

          data = await response.json();

          if (response.ok) {
            success = true;
            console.log('Interview Questions:', data.data);
            SetJsonResponse(data.data);
            if(data.mockId) {
              setOpenDialog(false);
              router.push('/dashboard/interview/' + data.mockId);
            }
          } else {
            if(response.status === 503) {
              attempt++;
              retryMessage = `Retrying... Attempt ${attempt} of ${maxRetries}`;
              setErrorMessage(retryMessage);
              console.error(`503 Error, attempt ${attempt}:`, data.error);
              if (attempt < maxRetries) {
                // Exponential backoff delay
                const delay = Math.pow(2, attempt) * 1000;
                await new Promise(resolve => setTimeout(resolve, delay));
                continue;
              } else {
                setErrorMessage('The AI model is currently overloaded. Please try again later.');
              }
            } else {
              setErrorMessage(data.error || 'An error occurred. Please try again.');
            }
            console.error('Error:', data.error);
            break;
          }
        } catch (error) {
          setErrorMessage('Failed to fetch interview questions. Please check your connection and try again.');
          console.error('Fetch error:', error);
          break;
        }
      }
      setLoading(false);
    }
  return (
    <div>
      <div className='p-10 border rounded-lg bg-secondary hover:scale-105 hover:shadow-md cursor-pointer transition-all'
      onClick={()=>setOpenDialog(true)}
      
      >
        <h2 className=' text-lg text-center'>
            +Add New
        </h2>
      </div>
      <Dialog open={openDailog}>
  
  <DialogContent className="max-w-2xl">
    <DialogHeader>
      <DialogTitle className='text-2xl'> Tell me about yourself </DialogTitle>
      <DialogDescription>
        <form onSubmit={onSubmit}> 
        <div>
            <h2>Add Details about your job position/role, Job description and years of experience</h2>
            <div className='mt-7 my-3'>
                <label>job role/job position</label>
                <Input placeholder="Ex. Full Stack Developer" required 
                onChange={(event)=>setJobPosition(event.target.value)}
                />
                
            </div>
             <div className='my-3'>
                <label>Job Description / Tech Stack (In Short)</label>
                <Input placeholder="eX. React, Angular, Node.js, Mysql etc" required
                onChange={(event)=>setJobDesc(event.target.value)}
                />
            </div>
            <div className='my-3'>
                <label>Year of Experience</label>
                <Input placeholder="Ex.5" type="number" max="50" required
                onChange={(event)=>setJobExperience(event.target.value)}
                />
            </div>
            {errorMessage && (
              <div className="text-red-600 mt-2">
                {errorMessage}
              </div>
            )}
        </div>
        <div className='flex gap-5 justify-end'>
            <Button variant="ghost" onClick={()=>setOpenDialog(false)}>Cancel</Button>
             <Button type="submit" disabled={loading}>
              {loading?
              <>
              <LoaderCircle className='animate-spin'/>'Generating From AI'
              </>:'Start Interview'
            }
              </Button>
        </div>
        </form>
      </DialogDescription>
    </DialogHeader>
  </DialogContent>
</Dialog>
    </div>
  )
}

export default AddNewInterview
