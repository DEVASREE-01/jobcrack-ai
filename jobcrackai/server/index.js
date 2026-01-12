import express from 'express';
import cors from 'cors';
import multer from 'multer';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import path from 'path';

dotenv.config();

const app = express();
const port = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

const upload = multer({
  limits: { fileSize: 100 * 1024 * 1024 },
  storage: multer.memoryStorage(),
});

app.get('/api/health', (req, res) => {
  res.json({ ok: true, message: 'Server healthy' });
});

// Simple question bank by domain/type (can be replaced by DB later)
const QUESTION_BANK = {
  technical: {
    java: [
      'Explain the differences between an interface and an abstract class in Java.',
      'What is the JVM? How do JDK and JRE differ?',
      'Describe Java memory model (heap vs stack, GC roots).',
      'Explain equals() and hashCode() contract and when to override.',
      'What are generics in Java and what is type erasure?',
      'How does ConcurrentHashMap work internally?',
      'Difference between synchronized and ReentrantLock.',
      'What are the states of a Java thread? Explain transitions.',
      'Explain volatile keyword and its use cases.',
      'What is the happens-before relationship in Java?',
      'How does Garbage Collection work? Describe G1/ZGC/Serial.',
      'What are soft, weak, and phantom references?',
      'Explain String pool, StringBuilder vs StringBuffer.',
      'Difference between final, finally, and finalize.',
      'What is a ClassLoader? Types and how they work.',
      'Explain reflection and its trade-offs.',
      'Describe annotations and retention policies.',
      'What is Optional and when should you use it?',
      'Explain records in modern Java and use cases.',
      'What are sealed classes/interfaces?',
      'What is functional programming support in Java 8+ (lambdas, streams)?',
      'Difference between map, flatMap, and reduce in Streams.',
      'Explain parallel streams and caveats.',
      'What is CompletableFuture and common patterns (thenCompose, thenCombine)?',
      'Difference between Callable and Runnable.',
      'Explain ExecutorService and thread pools.',
      'What are synchronized blocks vs concurrent utilities (Locks, Semaphores)?',
      'Explain deadlock, livelock, starvation with examples.',
      'What is immutability? How to design immutable classes.',
      'Explain serialization and externalization.',
      'What is the difference between ArrayList and LinkedList?',
      'Compare HashMap, LinkedHashMap, TreeMap.',
      'How do hashCode collisions get resolved in HashMap (Java 8 tree bins)?',
      'Explain identityHashMap and when to use it.',
      'What are NavigableMap and NavigableSet?',
      'What is the difference between fail-fast and fail-safe iterators?',
      'Explain var keyword and local variable type inference.',
      'Pattern matching for instanceof—what does it solve?',
      'What are records pattern matching and switch expressions?',
      'Describe modules (JPMS) and when to use them.',
      'How does NIO.2 differ from traditional IO? Files, Paths, Channels.',
      'Explain memory leaks in Java and common causes.',
      'How to profile a Java application (JFR, VisualVM)?',
      'Describe common GC tuning flags and when to tune.',
      'What is the difference between checked and unchecked exceptions?',
      'Best practices for designing custom exceptions.',
      'Explain JIT compilation and hotspots.',
      'Describe escape analysis and scalar replacement.',
      'What is Project Loom (virtual threads) and benefits?',
      'How would you design a rate limiter in Java?',
      'How do you implement caching with ConcurrentHashMap and computeIfAbsent?',
      'Explain BigDecimal pitfalls (scale, precision) and best practices.'
    ],
    spring: [
      'Explain dependency injection and inversion of control in Spring.',
      'What are Spring Boot starters and auto-configuration?',
      'How do you implement AOP in Spring and common use cases?' ,
      'How does Spring handle transaction management?' 
    ],
    system_design: [
      'Design a scalable URL shortener. Discuss hashing, storage, and redirects.',
      'Design a notification service supporting email, SMS, and push with retries.',
      'Design a ride-hailing matching system (drivers/passengers, geo-index).'
    ]
  },
  hr: {
    general: [
      'Tell me about a time you resolved a team conflict.',
      'Describe a situation where you influenced without authority.',
      'What motivates you at work and how do you handle setbacks?'
    ]
  },
  behavioral: {
    general: [
      'Describe a failure and what you learned from it.',
      'Tell me about a time you led through ambiguity.'
    ]
  }
};

app.get('/api/questions', (req, res) => {
  const { type = 'technical', domain = 'java' } = req.query;
  let questions = [];
  const t = QUESTION_BANK[type];
  if (t) {
    if (Array.isArray(t)) questions = t;
    else questions = t[domain] || t['java'] || [];
  }
  res.json({ success: true, type, domain, count: questions.length, questions });
});

app.post('/api/analyze', upload.single('media'), async (req, res) => {
  try {
    const interviewType = req.body?.interviewType || 'technical';
    const hasMedia = !!req.file;

    // Basic mock analysis
    const rand = (min, max) => Math.round((Math.random() * (max - min) + min) * 100) / 100;
    const mockFeedback = {
      interviewType,
      receivedMedia: hasMedia,
      metrics: {
        tone: ['Neutral-Positive','Positive','Neutral','Calm','Enthusiastic'][Math.floor(Math.random()*5)],
        confidence: rand(0.6, 0.95),
        facialExpression: ['Attentive','Engaged','Serious','Smiling'][Math.floor(Math.random()*4)],
        answerRelevance: rand(0.6, 0.95),
        speakingPaceWpm: Math.floor(rand(95, 140)),
        fillerWordsPerMin: Math.floor(rand(0, 5)),
      },
      suggestions: [
        'Add concrete examples with measurable impact.',
        'Pause briefly between points to improve clarity.',
        'Mirror the question in your opening sentence.',
      ],
    };

    // Optional: integrate OpenAI if API key present (placeholder without transcription)
    // In a real setup, you would run speech-to-text, then send the transcript to the LLM.

    return res.json({ success: true, feedback: mockFeedback });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, error: 'Analysis failed' });
  }
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
