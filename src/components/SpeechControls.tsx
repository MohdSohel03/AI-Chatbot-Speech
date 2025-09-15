import React from 'react';
import { Volume2, VolumeX, Pause, Play, Square } from 'lucide-react';

interface SpeechControlsProps {
  isSpeaking: boolean;
  isPaused: boolean;
  isSupported: boolean;
  onSpeak: () => void;
  onStop: () => void;
  onPause: () => void;
  onResume: () => void;
  disabled?: boolean;
}

const SpeechControls: React.FC<SpeechControlsProps> = ({
  isSpeaking,
  isPaused,
  isSupported,
  onSpeak,
  onStop,
  onPause,
  onResume,
  disabled = false,
}) => {
  if (!isSupported) {
    return (
      <button
        disabled
        className="p-2 text-gray-400 cursor-not-allowed"
        title="Text-to-speech not supported in this browser"
      >
        <VolumeX size={16} />
      </button>
    );
  }

  if (!isSpeaking && !isPaused) {
    return (
      <button
        onClick={onSpeak}
        disabled={disabled}
        className={`p-2 rounded-lg transition-colors ${
          disabled
            ? 'text-gray-400 cursor-not-allowed'
            : 'text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700'
        }`}
        title="Read message aloud"
      >
        <Volume2 size={16} />
      </button>
    );
  }

  return (
    <div className="flex items-center gap-1">
      {isPaused ? (
        <button
          onClick={onResume}
          disabled={disabled}
          className={`p-2 rounded-lg transition-colors ${
            disabled
              ? 'text-gray-400 cursor-not-allowed'
              : 'text-green-600 hover:bg-green-100 dark:text-green-400 dark:hover:bg-green-900/30'
          }`}
          title="Resume speech"
        >
          <Play size={16} />
        </button>
      ) : (
        <button
          onClick={onPause}
          disabled={disabled}
          className={`p-2 rounded-lg transition-colors ${
            disabled
              ? 'text-gray-400 cursor-not-allowed'
              : 'text-yellow-600 hover:bg-yellow-100 dark:text-yellow-400 dark:hover:bg-yellow-900/30'
          }`}
          title="Pause speech"
        >
          <Pause size={16} />
        </button>
      )}
      
      <button
        onClick={onStop}
        disabled={disabled}
        className={`p-2 rounded-lg transition-colors ${
          disabled
            ? 'text-gray-400 cursor-not-allowed'
            : 'text-red-600 hover:bg-red-100 dark:text-red-400 dark:hover:bg-red-900/30'
        }`}
        title="Stop speech"
      >
        <Square size={16} />
      </button>
    </div>
  );
};

export default SpeechControls;