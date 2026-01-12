import React, { useEffect, useRef, useState } from 'react';
import Icon from '../../../components/AppIcon';

const RecordingPanel = ({ interviewType = 'technical', onFeedback, questionText = '', autoSpeak = false, autoStartCamera = false, enableFaceDetection = true, showQuestionOverlay = false, requestOnMount = true }) => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);
  const streamRef = useRef(null);
  const rafRef = useRef(null);
  const detectorRef = useRef(null);
  const audioCtxRef = useRef(null);
  const analyserRef = useRef(null);
  const audioRafRef = useRef(null);
  const devicesRef = useRef({ videos: [], audios: [] });
  const currentCamIndexRef = useRef(0);
  const currentMicIndexRef = useRef(0);

  const [permissionGranted, setPermissionGranted] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState('');
  const [elapsed, setElapsed] = useState(0);
  const [micLevel, setMicLevel] = useState(0);
  const timerRef = useRef(null);

  // Internal question flow
  const buildQuestions = (type) => {
    if (type === 'technical') return [
      'What are the key features introduced in Java 8?',
      'Explain the differences between interface and abstract class in Java.',
      'How does the JVM manage memory and garbage collection?',
      'What is the purpose of equals() and hashCode()? When to override?',
      'Explain concurrency primitives in Java (synchronized, locks).',
      'What is a CompletableFuture and how do you compose tasks?',
      'Describe how ConcurrentHashMap works internally.',
      'What are checked vs unchecked exceptions and best practices?'
    ];
    if (type === 'hr') return [
      'Tell me about a time you resolved a team conflict.',
      'Describe a situation where you influenced without authority.',
      'What motivates you and how do you handle setbacks?',
      'Tell me about a time you received critical feedback.'
    ];
    return [
      'Describe a time you led through ambiguity.',
      'Tell me about a failure and what you learned.',
      'Give an example of handling competing priorities.'
    ];
  };

  // Attempt opening stream with multiple fallbacks and selected deviceIds
  const enumerateDevicesSafe = async () => {
    try {
      const list = await navigator.mediaDevices.enumerateDevices();
      devicesRef.current.videos = list.filter(d => d.kind === 'videoinput');
      devicesRef.current.audios = list.filter(d => d.kind === 'audioinput');
      if (devicesRef.current.videos.length === 0 || devicesRef.current.audios.length === 0) {
        // Sometimes labels empty until a temp permission—ignore
      }
    } catch {}
  };

  const openBestStream = async () => {
    // Try several constraint sets in order
    const videoPrefs = [
      { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } },
      { facingMode: 'user' },
      { width: { ideal: 640 }, height: { ideal: 480 } }
    ];
    const audioPrefs = [true, { echoCancellation: true }, { noiseSuppression: true }];

    // If deviceId known, prepend that option
    await enumerateDevicesSafe();
    const vids = devicesRef.current.videos;
    const auds = devicesRef.current.audios;
    const vidIdx = Math.min(currentCamIndexRef.current, Math.max(0, vids.length - 1));
    const audIdx = Math.min(currentMicIndexRef.current, Math.max(0, auds.length - 1));
    const withIds = [];
    if (vids[vidIdx]) withIds.push({ deviceId: { exact: vids[vidIdx].deviceId } });

    const trials = [];
    // DeviceId first, then preference combos
    for (const v of withIds.concat(videoPrefs)) {
      for (const a of audioPrefs) {
        trials.push({ video: v, audio: a });
      }
    }

    let lastErr;
    for (const c of trials) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia(c);
        return stream;
      } catch (e) { lastErr = e; }
    }
    throw lastErr || new Error('Unable to open media stream');
  };

  const selectNextCamera = async () => {
    await enumerateDevicesSafe();
    if (devicesRef.current.videos.length === 0) return;
    currentCamIndexRef.current = (currentCamIndexRef.current + 1) % devicesRef.current.videos.length;
    await restartStreamWithSelection();
  };

  const selectNextMic = async () => {
    await enumerateDevicesSafe();
    if (devicesRef.current.audios.length === 0) return;
    currentMicIndexRef.current = (currentMicIndexRef.current + 1) % devicesRef.current.audios.length;
    await restartStreamWithSelection();
  };

  const restartStreamWithSelection = async () => {
    try {
      stopTracks();
      const stream = await openBestStream();
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setPermissionGranted(true);
      if (enableFaceDetection) startDetectFaces();
      startAudioMeter();
      setError('');
    } catch (e) {
      setError('Unable to switch camera/mic. Check permissions and try again.');
    }
  };
  const [questionsInternal, setQuestionsInternal] = useState(buildQuestions(interviewType));
  const [qIndex, setQIndex] = useState(-1); // -1 until Start Recording pressed
  const [allFeedback, setAllFeedback] = useState([]); // per-question feedback list
  const [sessionComplete, setSessionComplete] = useState(false);

  useEffect(() => {
    return () => {
      stopTracks();
      try { window.speechSynthesis?.cancel(); } catch {}
      if (timerRef.current) clearInterval(timerRef.current);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (audioRafRef.current) cancelAnimationFrame(audioRafRef.current);
      try { audioCtxRef.current && audioCtxRef.current.close(); } catch {}
    };
  }, []);

  // Proactively request permissions on mount so the face shows up immediately
  useEffect(() => {
    let didRequest = false;
    (async () => {
      if (requestOnMount && !permissionGranted && !didRequest) {
        didRequest = true;
        await requestPermissions();
      }
    })();
    // no cleanup needed
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [requestOnMount]);

  // Reset internal questions when interview type changes
  useEffect(() => {
    setQuestionsInternal(buildQuestions(interviewType));
    setQIndex(-1);
    setAllFeedback([]);
    setSessionComplete(false);
  }, [interviewType]);

  // Speak the current question when enabled or when question changes
  useEffect(() => {
    const currentQ = qIndex >= 0 ? questionsInternal[qIndex] : '';
    const effective = currentQ || questionText;
    if (!autoSpeak || !effective) return;
    speakQuestion(effective);
    return () => {
      try { window.speechSynthesis?.cancel(); } catch {}
    };
  }, [autoSpeak, questionText, qIndex, questionsInternal]);

  // Auto-start camera when requested
  useEffect(() => {
    if (autoStartCamera && !permissionGranted) {
      requestPermissions();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoStartCamera]);

  const stopTracks = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (videoRef.current) {
      try { videoRef.current.pause(); } catch {}
      videoRef.current.srcObject = null;
    }
    if (canvasRef.current) {
      const ctx = canvasRef.current.getContext('2d');
      ctx && ctx.clearRect(0,0,canvasRef.current.width, canvasRef.current.height);
    }
    if (audioRafRef.current) {
      cancelAnimationFrame(audioRafRef.current);
      audioRafRef.current = null;
    }
    try { audioCtxRef.current && audioCtxRef.current.close(); } catch {}
  };

  const requestPermissions = async () => {
    setError('');
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setError('MediaDevices API not supported in this browser.');
        return;
      }
      const stream = await openBestStream();
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        // Wait for dimensions to be ready before starting overlays
        await videoRef.current.play();
        await new Promise((r) => {
          if (videoRef.current.readyState >= 2) return r();
          videoRef.current.onloadedmetadata = () => r();
        });
      }
      setPermissionGranted(true);
      if (enableFaceDetection) startDetectFaces();
      startAudioMeter();
    } catch (e) {
      const msg = e?.name === 'NotAllowedError'
        ? 'Permission denied. Please allow camera/mic in your browser and try again.'
        : e?.name === 'NotFoundError'
        ? 'No camera or microphone found. Check device connections.'
        : 'Could not start camera/mic. Try selecting a different device.';
      setError(msg);
      // Try to pre-enumerate devices for manual selection
      try { await enumerateDevicesSafe(); } catch {}
    }
  };

  const startRecording = async () => {
    if (!streamRef.current || !permissionGranted) {
      await requestPermissions();
    }
    if (!streamRef.current) return;
    try {
      // Initialize first question on first start
      setSessionComplete(false);
      setAllFeedback((prev) => prev);
      setQIndex((prev) => {
        const next = prev < 0 ? 0 : prev;
        const q = questionsInternal[next] || questionText;
        if (autoSpeak && q) speakQuestion(q);
        return next;
      });
      const mimeType = getSupportedMimeType();
      const mediaRecorder = new MediaRecorder(streamRef.current, mimeType ? { mimeType } : undefined);
      chunksRef.current = [];
      mediaRecorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) chunksRef.current.push(e.data);
      };
      mediaRecorder.onstop = handleStop;
      mediaRecorderRef.current = mediaRecorder;
      mediaRecorder.start(1000);
      setIsRecording(true);
      setElapsed(0);
      timerRef.current = setInterval(() => setElapsed(prev => prev + 1), 1000);
    } catch (e) {
      setError('Unable to start recording in this browser.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
    setIsRecording(false);
    if (timerRef.current) clearInterval(timerRef.current);
  };

  const handleStop = async () => {
    try {
      const blob = new Blob(chunksRef.current, { type: chunksRef.current?.[0]?.type || 'video/webm' });
      const feedback = await analyze(blob);
      // Append per-question feedback
      setAllFeedback((prev) => {
        const q = qIndex >= 0 ? (questionsInternal[qIndex] || questionText) : questionText;
        return [...prev, { question: q, feedback }];
      });
      // Advance to next question or complete
      setQIndex((prev) => {
        const nextIdx = prev + 1;
        if (nextIdx >= questionsInternal.length) {
          setSessionComplete(true);
          return prev; // stay on last
        } else {
          const nextQ = questionsInternal[nextIdx];
          if (autoSpeak && nextQ) speakQuestion(nextQ);
          return nextIdx;
        }
      });
    } catch (e) {
      setError('Failed to finalize recording.');
    }
  };

  const analyze = async (blob) => {
    setIsAnalyzing(true);
    setError('');
    try {
      const form = new FormData();
      form.append('interviewType', interviewType);
      form.append('media', blob, `response.${blob.type.includes('mp4') ? 'mp4' : 'webm'}`);

      const res = await fetch('/api/analyze', {
        method: 'POST',
        body: form,
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data?.error || 'Analysis error');
      }
      onFeedback?.(data.feedback);
      return data.feedback;
    } catch (e) {
      setError(e.message || 'Upload/analysis failed');
      return null;
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getSupportedMimeType = () => {
    const types = [
      'video/webm;codecs=vp9,opus',
      'video/webm;codecs=vp8,opus',
      'video/webm',
      'video/mp4',
    ];
    for (const t of types) {
      if (MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(t)) return t;
    }
    return '';
  };

  const startDetectFaces = async () => {
    try {
      if (!enableFaceDetection) return;
      const video = videoRef.current;
      const canvas = canvasRef.current;
      if (!video || !canvas) return;
      if ('FaceDetector' in window) {
        detectorRef.current = new window.FaceDetector({ fastMode: true, maxDetectedFaces: 5 });
      } else {
        detectorRef.current = null;
      }

      const loop = async () => {
        if (!videoRef.current || !canvasRef.current) return;
        try {
          if (detectorRef.current) {
            const faces = await detectorRef.current.detect(videoRef.current);
            drawFaces(videoRef.current, canvasRef.current, faces || []);
          } else {
            const ctx = canvasRef.current.getContext('2d');
            const { videoWidth: w, videoHeight: h } = videoRef.current;
            if (w && h) {
              canvasRef.current.width = w;
              canvasRef.current.height = h;
              ctx.clearRect(0,0,w,h);
              ctx.strokeStyle = 'rgba(0,0,0,0.0)';
            }
          }
        } catch {}
        rafRef.current = requestAnimationFrame(loop);
      };
      if (!rafRef.current) rafRef.current = requestAnimationFrame(loop);
    } catch {}
  };

  const speakQuestion = (text) => {
    try {
      if (!('speechSynthesis' in window)) return;
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.rate = 0.95;
      utter.pitch = 1.0;
      utter.volume = 1.0;
      window.speechSynthesis.speak(utter);
    } catch {}
  };

  return (
    <div className="bg-card rounded-lg border border-border p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Icon name="Video" size={18} />
          <h3 className="font-semibold text-foreground">Practice & Analyze</h3>
        </div>
        {permissionGranted && (
          <div className="text-xs text-muted-foreground">{isRecording ? 'Recording...' : 'Ready'}</div>
        )}
      </div>

      {!permissionGranted ? (
        <div className="text-center">
          <div className="aspect-video w-full bg-muted rounded-md flex items-center justify-center mb-3">
            <Icon name="Camera" size={28} className="text-muted-foreground" />
          </div>
          <button onClick={requestPermissions} className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm hover:bg-primary/90">
            Enable Camera & Microphone
          </button>
          {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
        </div>
      ) : (
        <div>
          <div className="relative">
            <video ref={videoRef} className="w-full rounded-md bg-black" autoPlay playsInline muted style={{ transform: 'scaleX(-1)' }} />
            <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" style={{ transform: 'scaleX(-1)' }} />
            {showQuestionOverlay && (
              (() => {
                const currentQ = qIndex >= 0 ? questionsInternal[qIndex] : '';
                const displayQ = currentQ || questionText;
                return displayQ ? (
                  <div className="absolute top-2 right-2 bg-black/70 text-white text-sm p-3 rounded-md shadow-md w-72 lg:w-96">
                    <div className="opacity-80 text-xs mb-1">AI Question</div>
                    <div className="font-medium leading-snug">{displayQ}</div>
                  </div>
                ) : null;
              })()
            )}
          </div>
          <div className="flex items-center gap-3 mt-3">
            {!isRecording ? (
              <button onClick={startRecording} className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm hover:bg-primary/90">
                Start Recording
              </button>
            ) : (
              <button onClick={stopRecording} className="px-4 py-2 bg-red-600 text-white rounded-md text-sm hover:bg-red-700">
                Stop & Analyze
              </button>
            )}
            <button onClick={stopTracks} className="px-3 py-2 border border-border rounded-md text-sm hover:bg-muted">
              Stop Camera
            </button>
            {questionText && (
              <button onClick={() => speakQuestion(questionText)} className="px-3 py-2 border border-border rounded-md text-sm hover:bg-muted">
                Ask Again
              </button>
            )}
            <button onClick={selectNextCamera} className="px-3 py-2 border border-border rounded-md text-sm hover:bg-muted">
              Switch Camera
            </button>
            <button onClick={selectNextMic} className="px-3 py-2 border border-border rounded-md text-sm hover:bg-muted">
              Switch Mic
            </button>
            <span className="text-xs text-muted-foreground">Elapsed: {Math.floor(elapsed/60)}:{String(elapsed%60).padStart(2,'0')}</span>
          </div>
          {/* Mic level meter */}
          <div className="mt-2 h-2 bg-muted rounded-full overflow-hidden">
            <div className="h-full bg-primary transition-all" style={{ width: `${Math.round(micLevel*100)}%` }} />
          </div>
          {isAnalyzing && (
            <p className="mt-2 text-sm text-muted-foreground">Analyzing your response...</p>
          )}
          {error && (
            <div className="mt-2 text-sm">
              <p className="text-red-600">{error}</p>
              <div className="mt-2 flex items-center gap-2">
                <button onClick={requestPermissions} className="px-3 py-1.5 border border-border rounded-md text-xs hover:bg-muted">Retry</button>
                <button onClick={selectNextCamera} className="px-3 py-1.5 border border-border rounded-md text-xs hover:bg-muted">Try Another Camera</button>
                <button onClick={selectNextMic} className="px-3 py-1.5 border border-border rounded-md text-xs hover:bg-muted">Try Another Mic</button>
              </div>
            </div>
          )}

          {/* Session summary after all questions */}
          {sessionComplete && allFeedback.length > 0 && (
            <div className="mt-4 p-4 rounded-lg border border-border bg-card/60">
              <div className="font-semibold mb-2">Session Summary</div>
              {(() => {
                const n = allFeedback.length;
                const avg = (arr) => arr.reduce((a,b)=>a+(b||0),0)/Math.max(1,n);
                const conf = avg(allFeedback.map(x=>x.feedback?.metrics?.confidence));
                const rel = avg(allFeedback.map(x=>x.feedback?.metrics?.answerRelevance));
                const tones = {};
                allFeedback.forEach(x=>{ const t=x.feedback?.metrics?.tone; if(t) tones[t]=(tones[t]||0)+1; });
                const topTone = Object.entries(tones).sort((a,b)=>b[1]-a[1])[0]?.[0] || 'Neutral';
                return (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                    <div className="p-3 rounded-md border border-border"><div className="text-xs text-muted-foreground">Avg Confidence</div><div className="font-medium">{Math.round((conf||0)*100)}%</div></div>
                    <div className="p-3 rounded-md border border-border"><div className="text-xs text-muted-foreground">Avg Relevance</div><div className="font-medium">{Math.round((rel||0)*100)}%</div></div>
                    <div className="p-3 rounded-md border border-border"><div className="text-xs text-muted-foreground">Dominant Tone</div><div className="font-medium">{topTone}</div></div>
                    <div className="p-3 rounded-md border border-border"><div className="text-xs text-muted-foreground">Questions Answered</div><div className="font-medium">{n}</div></div>
                  </div>
                );
              })()}
              <div className="mt-3 text-xs text-muted-foreground">You can restart recording to repeat questions or change interview type to reset.</div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default RecordingPanel;

// Helpers for face detection
function drawFaces(video, canvas, faces) {
  if (!canvas || !video) return;
  const ctx = canvas.getContext('2d');
  const { videoWidth: w, videoHeight: h } = video;
  if (!w || !h) return;
  canvas.width = w;
  canvas.height = h;
  ctx.clearRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(0, 200, 255, 0.9)';
  ctx.lineWidth = 2;
  ctx.fillStyle = 'rgba(0, 200, 255, 0.15)';
  for (const f of faces) {
    const { x, y, width, height } = f.boundingBox || f;
    ctx.strokeRect(x, y, width, height);
    ctx.fillRect(x, y, width, height);
  }
}

function startDetectFaces() {}
