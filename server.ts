import 'dotenv/config';
import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const MAX_IMAGE_BYTES = 6 * 1024 * 1024;
const ALLOWED_MIMES = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif']);

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

interface ScanResponseBody {
  title: string;
  steps: string[];
  finalAnswer: string;
  funTip: string;
}

const SCAN_SCHEMA = {
  type: 'object',
  properties: {
    title: {
      type: 'string',
      description: 'Short clear title summarizing the question.',
    },
    steps: {
      type: 'array',
      items: { type: 'string' },
      description: 'Simple numbered step-by-step explanation easy for a young child (age 3 to 10) to follow.',
    },
    finalAnswer: {
      type: 'string',
      description: 'Clear direct final answer in one short sentence.',
    },
    funTip: {
      type: 'string',
      description: 'One short encouraging study tip or memory trick.',
    },
  },
  required: ['title', 'steps', 'finalAnswer', 'funTip'],
};

function sanitizeBase64(raw: string): string {
  const commaIdx = raw.indexOf(',');
  return (commaIdx >= 0 ? raw.slice(commaIdx + 1) : raw).replace(/\s+/g, '');
}

async function callGeminiWithRetry(params: Parameters<typeof ai.interactions.create>[0]) {
  let lastErr: unknown;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      return await ai.interactions.create(params);
    } catch (err: unknown) {
      lastErr = err;
      const msg = err instanceof Error ? err.message : String(err);
      if (/400|401|403|404|API_KEY_INVALID|PERMISSION_DENIED/.test(msg)) {
        throw err;
      }
      await new Promise((r) => setTimeout(r, 600 * (attempt + 1)));
    }
  }
  throw lastErr;
}

const app = express();
app.use(express.json({ limit: '12mb' }));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

app.post('/api/scan-question', async (req, res) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({
        error: 'Gemini API key is not configured. Please check your key in Settings > Secrets.',
      });
      return;
    }

    const body = req.body as {
      question?: unknown;
      imageData?: unknown;
      mimeType?: unknown;
      lang?: unknown;
    };

    const lang = body.lang === 'hi' ? 'hi' : 'en';
    const question = typeof body.question === 'string' ? body.question.trim().slice(0, 1200) : '';
    const hasImage = typeof body.imageData === 'string' && body.imageData.trim().length > 0;

    if (!question && !hasImage) {
      res.status(400).json({
        error:
          lang === 'hi'
            ? 'कृपया कोई प्रश्न लिखें या फ़ोटो अपलोड करें।'
            : 'Please type a question or upload/capture a photo.',
      });
      return;
    }

    const contentBlocks: Array<
      | { type: 'image'; mime_type: string; data: string }
      | { type: 'text'; text: string }
    > = [];

    if (hasImage) {
      const mime = typeof body.mimeType === 'string' ? body.mimeType.trim().toLowerCase() : 'image/jpeg';
      if (!ALLOWED_MIMES.has(mime)) {
        res.status(400).json({
          error:
            lang === 'hi'
              ? 'केवल JPG, PNG, WEBP या GIF फ़ोटो समर्थित हैं।'
              : 'Only JPG, PNG, WEBP, or GIF images are supported.',
        });
        return;
      }
      const b64 = sanitizeBase64(body.imageData as string);
      const estimatedBytes = Math.floor((b64.length * 3) / 4);
      if (estimatedBytes > MAX_IMAGE_BYTES || b64.length < 16) {
        res.status(400).json({
          error:
            lang === 'hi'
              ? 'कृपया 6 MB से छोटी साफ़ फ़ोटो चुनें।'
              : 'Please select a clear image smaller than 6 MB.',
        });
        return;
      }
      contentBlocks.push({
        type: 'image',
        mime_type: mime,
        data: b64,
      });
    }

    const promptText =
      lang === 'hi'
        ? question
          ? `बच्चे का प्रश्न: "${question}". अगर फ़ोटो भी दी गई है तो फ़ोटो को ध्यान से पढ़कर सरल, सही और चरणबद्ध (step-by-step) उत्तर पूरी तरह शुद्ध हिंदी (देवनागरी लिपि) में दो।`
          : 'दी गई फ़ोटो में लिखा प्रश्न या चित्र ध्यान से पढ़ो और छोटे बच्चे के लिए सरल, सही और चरणबद्ध (step-by-step) उत्तर पूरी तरह शुद्ध हिंदी (देवनागरी लिपि) में दो।'
        : question
          ? `Child's question: "${question}". If a photo is also attached, read it carefully and explain the accurate step-by-step answer strictly in clear, simple English.`
          : 'Read the question or picture shown in the attached photo carefully and explain the accurate step-by-step answer strictly in clear, simple English for a young child.';

    contentBlocks.push({ type: 'text', text: promptText });

    const systemInstruction =
      lang === 'hi'
        ? 'आप "नन्ही उड़ान" के एक प्यारे, धैर्यवान भारतीय शिक्षक हैं। आप केवल साफ़, सरल, प्राकृतिक हिंदी (देवनागरी लिपि) में ही उत्तर देते हैं। कठिन अंग्रेज़ी शब्दों से बचें (केवल संख्या या गणित के चिह्न रह सकते हैं)। छोटे बच्चों (उम्र 3 से 10 वर्ष) के लिए हर कदम साफ़, छोटा और मज़ेदार रखें। यदि फ़ोटो धुंधली है या प्रश्न अधूरा है तो विनम्रता से हिंदी में बताएं।'
        : 'You are a warm, patient kids teacher for "Nanhi Udaan". Respond STRICTLY in clear, simple, natural English (no Hindi words or Devanagari script). Keep every step short, accurate, encouraging, and easy for young children (ages 3 to 10) to read and hear aloud. If the image is blurry or unclear, kindly explain what is missing.';

    const interaction = await callGeminiWithRetry({
      model: 'gemini-helium',
      input: hasImage ? contentBlocks : promptText,
      system_instruction: systemInstruction,
      store: false,
      stream: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: SCAN_SCHEMA,
      },
    });

    const rawText =
      'output_text' in interaction && typeof interaction.output_text === 'string'
        ? interaction.output_text.trim()
        : '';
    if (!rawText) {
      res.status(502).json({
        error:
          lang === 'hi'
            ? 'इस समय उत्तर प्राप्त नहीं हो सका। कृपया दोबारा प्रयास करें।'
            : 'Could not generate an answer right now. Please try again.',
      });
      return;
    }

    let parsed: ScanResponseBody;
    try {
      const jsonObj = JSON.parse(rawText) as Partial<ScanResponseBody>;
      parsed = {
        title: typeof jsonObj.title === 'string' ? jsonObj.title : (lang === 'hi' ? 'प्रश्न का उत्तर' : 'Answer'),
        steps: Array.isArray(jsonObj.steps) ? jsonObj.steps.filter((s): s is string => typeof s === 'string') : [],
        finalAnswer: typeof jsonObj.finalAnswer === 'string' ? jsonObj.finalAnswer : '',
        funTip: typeof jsonObj.funTip === 'string' ? jsonObj.funTip : '',
      };
    } catch {
      parsed = {
        title: lang === 'hi' ? 'प्रश्न का उत्तर' : 'Answer',
        steps: [rawText],
        finalAnswer: rawText,
        funTip: '',
      };
    }

    res.json({ ok: true, lang, answer: parsed });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unexpected server error';
    const status = /RESOURCE_EXHAUSTED|429/.test(message)
      ? 429
      : /PERMISSION_DENIED|403|API_KEY_INVALID/.test(message)
        ? 403
        : 500;
    res.status(status).json({
      error:
        status === 429
          ? 'Usage limit reached. Please wait a moment or check your API plan in Settings > Secrets.'
          : status === 403
            ? 'Please verify your Gemini API key in Settings > Secrets.'
            : `Unable to solve right now: ${message}`,
    });
  }
});

async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Nanhi Udaan server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
