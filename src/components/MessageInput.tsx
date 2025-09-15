import React, { useState, useRef, useEffect } from 'react';
import { Send } from 'lucide-react';
import SpeechButton from './SpeechButton';
import { useSpeechRecognition } from '../hooks/useSpeechRecognition';

interface MessageInputProps {
  onSendMessage: (content: string) => void;
  isLoading: boolean;
}

const MessageInput: React.FC<MessageInputProps> = ({ onSendMessage, isLoading }) => {
  const [message, setMessage] = useState('');
  const inputRef = useRef<HTMLTextAreaElement>(null);
  
  const {
    transcript,
    isListening,
    isSupported,
    error: speechError,
    startListening,
    stopListening,
    resetTranscript,
  } = useSpeechRecognition();

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, [isLoading]);

  // Update message when speech transcript changes
  useEffect(() => {
    if (transcript) {
      setMessage(transcript);
    }
  }, [transcript]);

  // Auto-submit when speech recognition stops and we have content
  useEffect(() => {
    if (!isListening && transcript.trim() && !isLoading) {
      // Small delay to ensure the transcript is complete
      const timer = setTimeout(() => {
        onSendMessage(transcript.trim());
        setMessage('');
        resetTranscript();
      }, 500);
      
      return () => clearTimeout(timer);
    }
  }, [isListening, transcript, isLoading, onSendMessage, resetTranscript]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim() && !isLoading) {
      onSendMessage(message);
      setMessage('');
      resetTranscript();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setMessage(e.target.value);
    
    // Auto-resize the textarea
    const textarea = e.target;
    textarea.style.height = 'auto';
    textarea.style.height = `${Math.min(textarea.scrollHeight, 150)}px`;
  };

  return (
    <div className="space-y-2">
      {speechError && (
        <div className="p-2 bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-200 rounded-lg text-sm">
          {speechError}
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="flex items-end gap-2">
        <div className="flex-1 relative">
          <textarea
            ref={inputRef}
            value={message}
            onChange={handleTextareaChange}
            onKeyDown={handleKeyDown}
            placeholder={isListening ? "Listening..." : "Type your message or use voice input..."}
            className={`w-full border border-slate-300 dark:border-slate-600 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-slate-700 dark:text-white resize-none min-h-[44px] max-h-[150px] ${
              isListening ? 'bg-red-50 dark:bg-red-900/10 border-red-300 dark:border-red-600' : ''
            }`}
            disabled={isLoading}
            rows={1}
          />
          {isListening && (
            <div className="absolute top-2 right-2">
              <div className="flex items-center text-red-600 dark:text-red-400">
                <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse mr-1"></div>
                <span className="text-xs">Recording</span>
              </div>
            </div>
          )}
        </div>
        
        <SpeechButton
          isListening={isListening}
          isSupported={isSupported}
          onStartListening={startListening}
          onStopListening={stopListening}
          disabled={isLoading}
        />
        
        <button
          type="submit"
          disabled={!message.trim() || isLoading}
          className={`bg-indigo-600 hover:bg-indigo-700 text-white p-3 rounded-lg transition-colors flex items-center justify-center min-h-[44px] ${
            !message.trim() || isLoading ? 'opacity-50 cursor-not-allowed' : ''
          }`}
        >
          <Send size={20} />
        </button>
      </form>
    </div>
  );
};

export default MessageInput;