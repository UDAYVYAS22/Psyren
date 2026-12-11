/* ==========================================================================
   useSpeechRecognition Hook
   ============================================================================ */

import { useState, useRef, useEffect, useCallback } from 'react';

interface SpeechRecognitionResult {
  transcript: string;
  isFinal: boolean;
  confidence: number;
}

interface UseSpeechRecognitionOptions {
  lang?: string;
  continuous?: boolean;
  interimResults?: boolean;
  maxAlternatives?: number;
  onResult?: (result: SpeechRecognitionResult) => void;
  onError?: (error: string) => void;
  onStart?: () => void;
  onEnd?: () => void;
}

interface UseSpeechRecognitionReturn {
  isListening: boolean;
  transcript: string;
  interimTranscript: string;
  error: string | null;
  startListening: () => void;
  stopListening: () => void;
  resetTranscript: () => void;
  isSupported: boolean;
}

// Extend Window interface for SpeechRecognition
declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

export function useSpeechRecognition(
  options: UseSpeechRecognitionOptions = {}
): UseSpeechRecognitionReturn {
  const {
    lang = 'en-US',
    continuous = true,
    interimResults = true,
    maxAlternatives = 1,
    onResult,
    onError,
    onStart,
    onEnd,
  } = options;

  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [interimTranscript, setInterimTranscript] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSupported, setIsSupported] = useState(false);

  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const isInitialized = useRef(false);

  // Initialize speech recognition
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      setIsSupported(false);
      return;
    }

    setIsSupported(true);

    const recognition = new SpeechRecognition();
    recognition.lang = lang;
    recognition.continuous = continuous;
    recognition.interimResults = interimResults;
    recognition.maxAlternatives = maxAlternatives;

    recognition.onstart = () => {
      setIsListening(true);
      setError(null);
      onStart?.();
    };

    recognition.onend = () => {
      setIsListening(false);
      onEnd?.();
    };

    recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
      const errorMsg = event.error;
      setError(errorMsg);
      onError?.(errorMsg);
      setIsListening(false);
    };

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      let finalTranscript = '';
      let interim = '';

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        const transcriptPart = result[0].transcript;
        const confidence = result[0].confidence;

        if (result.isFinal) {
          finalTranscript += transcriptPart;
        } else {
          interim += transcriptPart;
        }

        onResult?.({
          transcript: transcriptPart,
          isFinal: result.isFinal,
          confidence,
        });
      }

      if (finalTranscript) {
        setTranscript(prev => prev + finalTranscript);
      }
      setInterimTranscript(interim);
    };

    recognitionRef.current = recognition;
    isInitialized.current = true;

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
        recognitionRef.current = null;
      }
    };
  }, [lang, continuous, interimResults, maxAlternatives, onResult, onError, onStart, onEnd]);

  const startListening = useCallback(() => {
    if (!isSupported) {
      setError('Speech recognition not supported');
      return;
    }

    if (recognitionRef.current && !isListening) {
      try {
        setTranscript('');
        setInterimTranscript('');
        setError(null);
        recognitionRef.current.start();
      } catch (err) {
        setError('Failed to start speech recognition');
      }
    }
  }, [isSupported, isListening]);

  const stopListening = useCallback(() => {
    if (recognitionRef.current && isListening) {
      try {
        recognitionRef.current.stop();
      } catch (err) {
        setError('Failed to stop speech recognition');
      }
    }
  }, [isListening]);

  const resetTranscript = useCallback(() => {
    setTranscript('');
    setInterimTranscript('');
  }, []);

  return {
    isListening,
    transcript,
    interimTranscript,
    error,
    startListening,
    stopListening,
    resetTranscript,
    isSupported,
  };
}

/* ==========================================================================
   Specialized Speech Hooks
   ============================================================================ */

/**
 * Hook for food logging via voice
 */
export function useFoodVoiceInput(onResult: (foodName: string) => void) {
  const { isListening, transcript, error, startListening, stopListening, isSupported } = 
    useSpeechRecognition({
      lang: 'en-US',
      continuous: false,
      interimResults: true,
      onResult: ({ transcript, isFinal }) => {
        if (isFinal && transcript.trim()) {
          onResult(transcript.trim());
        }
      },
    });

  return {
    isListening,
    transcript,
    error,
    startListening,
    stopListening,
    isSupported,
  };
}

/**
 * Hook for water logging via voice
 */
export function useWaterVoiceInput(onResult: (amount: number) => void) {
  const { isListening, transcript, error, startListening, stopListening, isSupported } = 
    useSpeechRecognition({
      lang: 'en-US',
      continuous: false,
      interimResults: true,
      onResult: ({ transcript, isFinal }) => {
        if (isFinal && transcript.trim()) {
          // Parse amount from speech (e.g., "two glasses", "500 ml", "one bottle")
          const amount = parseWaterAmount(transcript);
          if (amount > 0) {
            onResult(amount);
          }
        }
      },
    });

  return {
    isListening,
    transcript,
    error,
    startListening,
    stopListening,
    isSupported,
  };
}

/**
 * Parse water amount from speech text
 */
function parseWaterAmount(text: string): number {
  const lowerText = text.toLowerCase().trim();
  
  // Number words
  const numberWords: Record<string, number> = {
    'one': 1, 'two': 2, 'three': 3, 'four': 4, 'five': 5,
    'six': 6, 'seven': 7, 'eight': 8, 'nine': 9, 'ten': 10,
    'half': 0.5, 'quarter': 0.25,
  };

  // Unit multipliers (in ml)
  const units: Record<string, number> = {
    'glass': 250, 'glasses': 250,
    'cup': 240, 'cups': 240,
    'bottle': 500, 'bottles': 500,
    'liter': 1000, 'liters': 1000, 'litre': 1000, 'litres': 1000,
    'ml': 1, 'milliliter': 1, 'milliliters': 1,
    'ounce': 29.57, 'ounces': 29.57, 'oz': 29.57,
  };

  // Try to extract number + unit
  const words = lowerText.split(/\s+/);
  
  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    
    // Check for number word
    let quantity = numberWords[word];
    if (!quantity && !isNaN(Number(word))) {
      quantity = Number(word);
    }
    
    if (quantity) {
      // Look for unit in next words
      for (let j = i + 1; j < Math.min(i + 3, words.length); j++) {
        const unitWord = words[j].replace(/[.,]/g, '');
        if (units[unitWord]) {
          return Math.round(quantity * units[unitWord]);
        }
      }
      
      // Default to glasses if no unit specified
      return Math.round(quantity * 250);
    }
  }

  return 0;
}