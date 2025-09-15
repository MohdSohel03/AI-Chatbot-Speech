import React from 'react';
import { Mic, MicOff, Loader2 } from 'lucide-react';

interface SpeechButtonProps {
  isListening: boolean;
  isSupported: boolean;
  onStartListening: () => void;
  onStopListening: () => void;
  disabled?: boolean;
}

const SpeechButton: React.FC<SpeechButtonProps> = ({
  isListening,
  isSupported,
  onStartListening,
  onStopListening,
  disabled = false,
}) => {
  if (!isSupported) {
    return (
      <button
        disabled
        className="p-2 text-gray-400 cursor-not-allowed"
        title="Speech recognition not supported in this browser"
      >
        <MicOff size={20} />
      </button>
    );
  }

  const handleClick = () => {
    if (isListening) {
      onStopListening();
    } else {
      onStartListening();
    }
  };

  return (
    <button
      onClick={handleClick}
      disabled={disabled}
      className={`p-2 rounded-lg transition-colors ${
        isListening
          ? 'bg-red-100 text-red-600 hover:bg-red-200 dark:bg-red-900/30 dark:text-red-400'
          : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600'
      } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      title={isListening ? 'Stop recording' : 'Start voice input'}
    >
      {isListening ? (
        <div className="flex items-center">
          <Loader2 size={20} className="animate-spin" />
        </div>
      ) : (
        <Mic size={20} />
      )}
    </button>
  );
};

export default SpeechButton;