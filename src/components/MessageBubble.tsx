import React from 'react';
import { Message } from '../types/chat';
import { formatTime } from '../utils/dateUtils';
import SpeechControls from './SpeechControls';
import { useTextToSpeech } from '../hooks/useTextToSpeech';

interface MessageBubbleProps {
  message: Message;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isUser = message.role === 'user';
  const {
    speak,
    stop,
    pause,
    resume,
    isSpeaking,
    isPaused,
    isSupported,
    error: speechError,
  } = useTextToSpeech();

  const handleSpeak = () => {
    speak(message.content);
  };

  return (
    <div className="space-y-1">
      <div
        className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
      >
        <div
          className={`max-w-[80%] rounded-2xl px-4 py-2 ${
            isUser
              ? 'bg-indigo-600 text-white rounded-tr-none'
              : 'bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white rounded-tl-none'
          }`}
        >
          <div className="whitespace-pre-wrap">{message.content}</div>
          <div className="flex items-center justify-between mt-2">
            <div
              className={`text-xs ${
                isUser ? 'text-indigo-200' : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              {formatTime(message.timestamp)}
            </div>
            {!isUser && (
              <SpeechControls
                isSpeaking={isSpeaking}
                isPaused={isPaused}
                isSupported={isSupported}
                onSpeak={handleSpeak}
                onStop={stop}
                onPause={pause}
                onResume={resume}
              />
            )}
          </div>
        </div>
      </div>
      {speechError && !isUser && (
        <div className="flex justify-start">
          <div className="max-w-[80%] p-2 bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-200 rounded-lg text-xs">
            Speech error: {speechError}
          </div>
        </div>
      )}
    </div>
  );
};

export default MessageBubble;