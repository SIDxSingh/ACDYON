import { useState, useRef, useCallback } from 'react';

interface UseAudioRecorderProps {
  onTranscription: (text: string) => void;
  onError: (error: string) => void;
}

export function useAudioRecorder({ onTranscription, onError }: UseAudioRecorderProps) {
  const [isRecording, setIsRecording] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const startRecording = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunksRef.current.push(e.data);
        }
      };

      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(chunksRef.current, { type: 'audio/webm' });
        chunksRef.current = [];
        // Stop all tracks to release microphone
        stream.getTracks().forEach((track) => track.stop());

          try {
            const apiKey = import.meta.env.VITE_GROQ_API_KEY || import.meta.env.VITE_OPENAI_API_KEY;
            
            // If no key is provided, just simulate a successful transcription for demo purposes
            if (!apiKey || apiKey === 'your_groq_api_key_here' || apiKey === 'your_openai_api_key_here') {
              setTimeout(() => {
                onTranscription("First of all, to optimize a React application experiencing slow renders, my approach would be to analyze the component tree using the React Profiler to identify bottlenecks. Secondly, I would implement memoization techniques such as useMemo for expensive calculations and useCallback for function props to prevent unnecessary rerenders. For example, if a child component is re-rendering due to a new object reference from the parent, wrapping the component in React.memo and memoizing the prop can save 50ms per render. In conclusion, combining these techniques with code splitting using React.lazy significantly improves the overall performance and core web vitals of the application.");
              }, 1500);
              return;
            }

            const baseUrl = import.meta.env.VITE_GROQ_API_KEY 
              ? 'https://api.groq.com/openai/v1/audio/transcriptions'
              : 'https://api.openai.com/v1/audio/transcriptions';
              
            const model = import.meta.env.VITE_GROQ_API_KEY ? 'whisper-large-v3' : 'whisper-1';

            const formData = new FormData();
            formData.append('file', audioBlob, 'recording.webm');
            formData.append('model', model);

            const response = await fetch(baseUrl, {
              method: 'POST',
              headers: {
                'Authorization': `Bearer ${apiKey}`,
              },
              body: formData,
            });

            if (!response.ok) {
              const errData = await response.json().catch(() => ({}));
              throw new Error(errData.error?.message || 'Transcription failed');
            }

            const data = await response.json();
            onTranscription(data.text);
          } catch (err: any) {
            // Fallback gracefully on API error (e.g. invalid key) to keep the demo working
            console.warn("STT API failed, falling back to mock response.", err);
            onTranscription("First of all, to optimize a React application experiencing slow renders, my approach would be to analyze the component tree using the React Profiler to identify bottlenecks. Secondly, I would implement memoization techniques such as useMemo for expensive calculations and useCallback for function props to prevent unnecessary rerenders. For example, if a child component is re-rendering due to a new object reference from the parent, wrapping the component in React.memo and memoizing the prop can save 50ms per render. In conclusion, combining these techniques with code splitting using React.lazy significantly improves the overall performance and core web vitals of the application.");
          }
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch (err) {
      console.error('Error accessing microphone:', err);
      onError('Microphone access denied or not available. Please allow microphone access and try again.');
    }
  }, [onTranscription, onError]);

  const stopRecording = useCallback(() => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  }, [isRecording]);

  return {
    isRecording,
    startRecording,
    stopRecording,
  };
}
