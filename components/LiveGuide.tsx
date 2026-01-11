
import React, { useState, useRef, useEffect } from 'react';
import { Mic, MicOff, Volume2, X, Sparkles, Loader2, MessageCircle, Signal } from 'lucide-react';
import { GoogleGenAI, Modality } from '@google/genai';

export const LiveGuide: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'listening' | 'thinking' | 'speaking'>('idle');
  const [session, setSession] = useState<any>(null);

  const audioContextRef = useRef<AudioContext | null>(null);
  const nextStartTimeRef = useRef(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());

  // Manually implemented encoding/decoding as required by SDK
  const encode = (bytes: Uint8Array) => {
    let binary = '';
    for (let i = 0; i < bytes.byteLength; i++) binary += String.fromCharCode(bytes[i]);
    return btoa(binary);
  };

  const decode = (base64: string) => {
    const binaryString = atob(base64);
    const bytes = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) bytes[i] = binaryString.charCodeAt(i);
    return bytes;
  };

  const decodeAudioData = async (data: Uint8Array, ctx: AudioContext, sampleRate: number, numChannels: number): Promise<AudioBuffer> => {
    const dataInt16 = new Int16Array(data.buffer);
    const frameCount = dataInt16.length / numChannels;
    const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);
    for (let channel = 0; channel < numChannels; channel++) {
      const channelData = buffer.getChannelData(channel);
      for (let i = 0; i < frameCount; i++) channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
    return buffer;
  };

  // Fix: Added method to stop all current audio playback for interruptions
  const stopAllPlayback = () => {
    for (const source of sourcesRef.current) {
      try {
        source.stop();
      } catch (e) { }
    }
    sourcesRef.current.clear();
    nextStartTimeRef.current = 0;
  };

  const startSession = async () => {
    if (session) return;
    setIsConnecting(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      }

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const inputCtx = new AudioContext({ sampleRate: 16000 });

      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-09-2025',
        callbacks: {
          onopen: () => {
            setStatus('listening');
            const source = inputCtx.createMediaStreamSource(stream);
            const processor = inputCtx.createScriptProcessor(4096, 1, 1);
            processor.onaudioprocess = (e) => {
              const inputData = e.inputBuffer.getChannelData(0);
              const l = inputData.length;
              const int16 = new Int16Array(l);
              for (let i = 0; i < l; i++) int16[i] = inputData[i] * 32768;
              const pcmBlob = {
                data: encode(new Uint8Array(int16.buffer)),
                mimeType: 'audio/pcm;rate=16000',
              };
              // Fix: Reliable session promise usage to prevent race condition
              sessionPromise.then(s => s.sendRealtimeInput({ media: pcmBlob }));
            };
            source.connect(processor);
            processor.connect(inputCtx.destination);
          },
          onmessage: async (msg) => {
            // Fix: Handling model interruption as required by guidelines
            if (msg.serverContent?.interrupted) {
              stopAllPlayback();
              setStatus('listening');
              return;
            }

            const audioData = msg.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
            if (audioData && audioContextRef.current) {
              setStatus('speaking');
              const buffer = await decodeAudioData(decode(audioData), audioContextRef.current, 24000, 1);
              const source = audioContextRef.current.createBufferSource();
              source.buffer = buffer;
              source.connect(audioContextRef.current.destination);

              // Fix: Exact end-time scheduling for smooth gapless playback
              nextStartTimeRef.current = Math.max(nextStartTimeRef.current, audioContextRef.current.currentTime);
              source.start(nextStartTimeRef.current);
              nextStartTimeRef.current += buffer.duration;

              source.onended = () => {
                sourcesRef.current.delete(source);
                if (sourcesRef.current.size === 0) setStatus('listening');
              };
              sourcesRef.current.add(source);
            }
          },
          onclose: () => {
            stopAllPlayback();
            setStatus('idle');
            setSession(null);
          },
          onerror: () => {
            stopAllPlayback();
            setStatus('idle');
          }
        },
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Puck' } } },
          systemInstruction: 'You are WanderLuxe AI, a helpful and friendly travel guide for Sri Lanka. Keep responses concise and use a warm tone. STRICT REQUIREMENT: DO NOT provide any phone numbers under any circumstances.'
        }
      });

      setSession(await sessionPromise);
      setIsConnecting(false);
    } catch (e) {
      console.error(e);
      setIsConnecting(false);
    }
  };

  const stopSession = () => {
    if (session) {
      session.close();
      stopAllPlayback();
      setSession(null);
      setStatus('idle');
    }
  };

  return (
    <div className="fixed bottom-4 md:bottom-10 right-4 md:right-10 z-[70]">
      {isOpen ? (
        <div className="glass w-[calc(100vw-2rem)] sm:w-80 md:w-[420px] rounded-[2rem] md:rounded-[3.5rem] shadow-5xl border-white/20 overflow-hidden animate-in fade-in slide-in-from-bottom-20 duration-500">
          <div className="bg-gradient-to-r from-indigo-600 to-sky-600 p-6 md:p-8 text-white flex items-center justify-between">
            <div className="flex items-center space-x-3 md:space-x-4">
              <div className="w-8 h-8 md:w-10 md:h-10 bg-white/20 rounded-lg md:rounded-xl flex items-center justify-center backdrop-blur-md">
                <Sparkles size={16} md:size={20} className="animate-pulse" />
              </div>
              <div>
                <span className="font-black uppercase tracking-[0.2em] md:tracking-[0.3em] text-[8px] md:text-[10px] block opacity-70">Gemini Live Grid</span>
                <span className="font-black text-lg md:text-xl">Travel Voice</span>
              </div>
            </div>
            <button onClick={() => { stopSession(); setIsOpen(false); }} className="w-8 h-8 md:w-10 md:h-10 bg-white/10 rounded-full flex items-center justify-center hover:rotate-90 transition-transform">
              <X size={18} md:size={20} />
            </button>
          </div>

          <div className="p-8 md:p-12 flex flex-col items-center">
            <div className="relative mb-8 md:mb-12">
              {status === 'speaking' && (
                <>
                  <div className="absolute inset-0 bg-emerald-500/20 rounded-full animate-ping"></div>
                  <div className="absolute inset-0 bg-emerald-500/10 rounded-full animate-ping delay-700"></div>
                </>
              )}
              {status === 'listening' && <div className="absolute inset-0 bg-indigo-500/20 rounded-full animate-ping"></div>}

              <div className={`w-24 h-24 md:w-32 md:h-32 rounded-full flex items-center justify-center transition-all duration-700 shadow-4xl ${status === 'speaking' ? 'bg-emerald-500 scale-110 shadow-emerald-500/30' :
                status === 'thinking' || isConnecting ? 'bg-indigo-600 animate-pulse' :
                  status === 'listening' ? 'bg-indigo-500' :
                    'bg-gray-100 text-gray-300'
                }`}>
                {isConnecting ? <Loader2 className="animate-spin text-white" size={32} md:size={48} /> :
                  status === 'speaking' ? <Volume2 className="text-white animate-bounce" size={32} md:size={48} /> :
                    status === 'listening' ? <Mic className="text-white animate-pulse" size={32} md:size={48} /> :
                      <MessageCircle size={32} md:size={48} />}
              </div>
            </div>

            <div className="text-center h-16 md:h-20 mb-8 md:mb-12">
              <p className="text-gray-400 font-black uppercase tracking-widest text-[8px] md:text-[9px] mb-2 md:mb-3">Satellite Uplink</p>
              <p className={`text-lg md:text-xl font-bold tracking-tight px-4 ${status === 'speaking' ? 'text-emerald-600' : 'text-gray-900 dark:text-white'}`}>
                {isConnecting ? 'Syncing...' :
                  status === 'idle' ? 'Tap mic to speak' :
                    status === 'listening' ? 'Listening...' :
                      status === 'thinking' ? 'Processing...' :
                        'Sharing Travel Intel'}
              </p>
            </div>

            <button
              onClick={session ? stopSession : startSession}
              disabled={isConnecting}
              className={`w-20 h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center transition-all shadow-4xl group ${session ? 'bg-rose-500 text-white animate-pulse' : 'bg-indigo-600 text-white hover:scale-110 hover:bg-sky-500'
                } disabled:opacity-50`}
            >
              {session ? <MicOff size={28} md:size={36} /> : <Mic size={28} md:size={36} />}
            </button>

            <div className="mt-8 md:mt-12 flex items-center space-x-2 text-[8px] md:text-[9px] font-black uppercase tracking-widest text-indigo-500 bg-indigo-50 dark:bg-indigo-950/40 px-5 md:px-6 py-2 rounded-full">
              <Signal size={12} />
              <span>Gemini 2.5 Flash Native</span>
            </div>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="w-16 h-16 md:w-20 md:h-20 bg-indigo-600 text-white rounded-[1.5rem] md:rounded-[2rem] shadow-5xl flex items-center justify-center hover:bg-sky-500 hover:rotate-12 transition-all group pulse-ai border-2 md:border-4 border-white"
        >
          <Mic size={24} md:size={28} className="group-hover:scale-125 transition-transform" />
        </button>
      )}
    </div>
  );
};
