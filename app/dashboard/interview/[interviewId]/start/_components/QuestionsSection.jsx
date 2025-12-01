import { Lightbulb, Volume2 } from 'lucide-react'
import React, { useState } from 'react'

function QuestionsSection({mockInterviewQuestion,activequestionindex}) {
  const [isPlaying, setIsPlaying] = useState(false);

  if (!mockInterviewQuestion || mockInterviewQuestion.length === 0) {
    return (
      <div className='p-5 border rounded-lg my-10'>
        <h2 className='text-center text-gray-500'>No interview questions available.</h2>
      </div>
    );
  }

  const handleToggleAudio = (text) => {
    if (isPlaying) {
      // stop audio
      window.speechSynthesis.cancel();
      setIsPlaying(false);
    } else {
      // play audio
      if (!window.speechSynthesis) {
        alert('Sorry, your browser does not support speech synthesis.');
        return;
      }
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "en-US";   // you can change to "en-IN" or others
      utterance.rate = 1;         // speed (0.5 = slow, 1 = normal, 2 = fast)
      utterance.pitch = 1;        // voice pitch
      utterance.volume = 1;       // volume (0 to 1)
      utterance.onend = () => setIsPlaying(false); // reset when finished
      window.speechSynthesis.speak(utterance);
      setIsPlaying(true);
    }
  };

  return (
    <div className='p-5 border rounded-lg my-10'>
        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5'>
            {mockInterviewQuestion.map((question,index)=>(
                <h2 key={index} className={`p-2 bg-secondary rounded-full text-xs md:text-sm text-center cursor-pointer font-bold${activequestionindex===index?' text-blue-900 border-6':' text-blue-500'}`}>Question #{index+1}</h2>
            ))}
        </div>
      <div className='flex items-center my-5 text-md md:text-lg gap-2'>
        <h2>
          {mockInterviewQuestion[activequestionindex]?.question}
        </h2>
        <button onClick={() => handleToggleAudio(mockInterviewQuestion[activequestionindex]?.question)} aria-label="Play question audio">
          <Volume2 className={`cursor-pointer hover:text-blue-700 ${isPlaying ? 'text-red-600' : 'text-blue-700'}`} size={24} />
        </button>
      </div>
      <div className='border rounded-lg p-5 bg-blue-100 mt-20'>
        <h2 className='flex gap-2 items-center text-blue-700'>
          <Lightbulb/>
          <strong>Note:</strong>
        </h2>
        <h2 className='text-sm text-blue-700 my-2'>{process.env.NEXT_PUBLIC_QUESTION_NOTE}</h2>
      </div>
    </div>
  )
}

export default QuestionsSection
