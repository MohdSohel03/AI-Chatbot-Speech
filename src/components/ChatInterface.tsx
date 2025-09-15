import React, { useState, useRef, useEffect } from 'react';
import MessageList from './MessageList';
import MessageInput from './MessageInput';
import SpeechSettings from './SpeechSettings';
import { Message } from '../types/chat';
import { sendMessageToAI } from '../services/apiService';
import { MessageSquare, Settings } from 'lucide-react';
import { useTextToSpeech } from '../hooks/useTextToSpeech';

const ChatInterface: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: "Hello! I'm an AI assistant. How can I help you today?",
      role: 'assistant',
      timestamp: new Date(),
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showSpeechSettings, setShowSpeechSettings] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const {
    voices,
    settings: speechSettings,
    updateSettings: updateSpeechSettings,
  } = useTextToSpeech();

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async (content: string) => {
    if (!content.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content,
      role: 'user',
      timestamp: new Date(),
    };

    setMessages((prevMessages) => [...prevMessages, userMessage]);
    setIsLoading(true);
    setError(null);

    try {
      const response = await sendMessageToAI(content, messages);
      
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: response,
        role: 'assistant',
        timestamp: new Date(),
      };

      setMessages((prevMessages) => [...prevMessages, assistantMessage]);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to get a response. Please try again.';
      setError(errorMessage);
      console.error('Error sending message:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-3xl bg-white dark:bg-slate-800 rounded-lg shadow-lg overflow-hidden flex flex-col h-[80vh] border border-slate-200 dark:border-slate-700">
      <div className="p-4 bg-indigo-600 dark:bg-indigo-700 text-white flex items-center justify-between">
        <div className="flex items-center">
          <MessageSquare className="mr-2" size={24} />
          <h1 className="text-xl font-semibold">Gemini AI Assistant</h1>
        </div>
        <SpeechSettings
          voices={voices}
          settings={speechSettings}
          onSettingsChange={updateSpeechSettings}
          isOpen={showSpeechSettings}
          onToggle={() => setShowSpeechSettings(!showSpeechSettings)}
        />
      </div>
      
      <div className="flex-1 overflow-y-auto p-4">
        <MessageList messages={messages} />
        {isLoading && (
          <div className="flex items-center text-slate-500 dark:text-slate-400 mt-2 ml-2">
            <div className="typing-indicator">
              <span></span>
              <span></span>
              <span></span>
            </div>
            <span className="ml-2 text-sm">AI is thinking...</span>
          </div>
        )}
        {error && (
          <div className="p-3 bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-200 rounded-lg mt-2">
            {error}
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      
      <div className="border-t border-slate-200 dark:border-slate-700 p-4">
        <MessageInput onSendMessage={handleSendMessage} isLoading={isLoading} />
      </div>
    </div>
  );
};

export default ChatInterface;