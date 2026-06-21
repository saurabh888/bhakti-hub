'use client';

import { useState, useEffect, useRef } from 'react';

interface Props {
  textToRead: string;
  languageCode: string;
}

export default function AudioPlayer({ textToRead, languageCode }: Props) {
  const [supported, setSupported] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [paused, setPaused] = useState(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      setSupported(true);
      const loadVoices = () => setVoices(window.speechSynthesis.getVoices());
      loadVoices();
      window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
      return () => window.speechSynthesis.removeEventListener('voiceschanged', loadVoices);
    }
  }, []);

  if (!supported) return null;

  const cleanText = textToRead.replace(/[#*`_]/g, '');

  function findVoice(): SpeechSynthesisVoice | null {
    const exact = voices.find((v) => v.lang === languageCode);
    if (exact) return exact;
    const prefix = languageCode.split('-')[0];
    return voices.find((v) => v.lang.startsWith(prefix)) ?? null;
  }

  function handlePlay() {
    if (paused && window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      setPaused(false);
      setSpeaking(true);
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(cleanText);
    const voice = findVoice();
    if (voice) utterance.lang = voice.lang;
    utterance.onstart = () => { setSpeaking(true); setPaused(false); };
    utterance.onend = () => { setSpeaking(false); setPaused(false); };
    utterance.onerror = () => { setSpeaking(false); setPaused(false); };
    utteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  }

  function handlePause() {
    window.speechSynthesis.pause();
    setSpeaking(false);
    setPaused(true);
  }

  function handleStop() {
    window.speechSynthesis.cancel();
    setSpeaking(false);
    setPaused(false);
  }

  return (
    <div className="flex items-center gap-3 p-3 rounded-xl bg-amber-50 border border-amber-200 w-fit">
      {speaking && (
        <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse" aria-hidden="true" />
      )}
      {!speaking && !paused ? (
        <button
          onClick={handlePlay}
          className="flex items-center gap-1.5 text-sm font-medium px-3 py-1.5 rounded-lg bg-amber-500 text-white hover:bg-amber-600 transition-colors"
          aria-label="Play audio"
        >
          ▶ Play
        </button>
      ) : (
        <>
          {speaking && (
            <button
              onClick={handlePause}
              className="flex items-center gap-1.5 text-sm font-medium px-3 py-1.5 rounded-lg bg-amber-500 text-white hover:bg-amber-600 transition-colors"
              aria-label="Pause audio"
            >
              ⏸ Pause
            </button>
          )}
          {paused && (
            <button
              onClick={handlePlay}
              className="flex items-center gap-1.5 text-sm font-medium px-3 py-1.5 rounded-lg bg-amber-500 text-white hover:bg-amber-600 transition-colors"
              aria-label="Resume audio"
            >
              ▶ Resume
            </button>
          )}
          <button
            onClick={handleStop}
            className="text-sm font-medium px-3 py-1.5 rounded-lg bg-white border border-amber-300 text-amber-700 hover:bg-amber-50 transition-colors"
            aria-label="Stop audio"
          >
            ⏹ Stop
          </button>
        </>
      )}
      <span className="text-xs text-amber-700 opacity-75">
        {speaking ? 'Speaking…' : paused ? 'Paused' : 'Listen'}
      </span>
    </div>
  );
}
