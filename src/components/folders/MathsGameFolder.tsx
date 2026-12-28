import { useCallback, useState } from 'react';
import { RefreshCw, Star } from 'lucide-react';
import type { Lang } from '../../types';
import { playChime, speakText } from '../../utils/speech';

type OpType = '+' | '-' | '×' | '÷';
type DiffLevel = 'easy' | 'medium';

interface PracticeQuestion {
  a: number;
  b: number;
  op: OpType;
  answer: number;
  options: number[];
}

interface MathsGameFolderProps {
  lang: Lang;
}

const STARS_KEY = 'nanhi_udaan_math_stars_v1';

function buildQuestion(op: OpType, diff: DiffLevel): PracticeQuestion {
  const max = diff === 'easy' ? 10 : 20;
  let a = 1;
  let b = 1;
  let answer = 2;

  if (op === '+') {
    a = Math.floor(Math.random() * max) + 1;
    b = Math.floor(Math.random() * max) + 1;
    answer = a + b;
  } else if (op === '-') {
    a = Math.floor(Math.random() * max) + 2;
    b = Math.floor(Math.random() * (a - 1)) + 1;
    answer = a - b;
  } else if (op === '×') {
    const tMax = diff === 'easy' ? 5 : 12;
    a = Math.floor(Math.random() * tMax) + 1;
    b = Math.floor(Math.random() * tMax) + 1;
    answer = a * b;
  } else {
    const dMax = diff === 'easy' ? 5 : 10;
    b = Math.floor(Math.random() * dMax) + 1;
    answer = Math.floor(Math.random() * dMax) + 1;
    a = b * answer;
  }

  const opts = new Set<number>([answer]);
  while (opts.size < 4) {
    const offset = (Math.floor(Math.random() * 5) + 1) * (Math.random() > 0.5 ? 1 : -1);
    const candidate = answer + offset;
    if (candidate >= 0) opts.add(candidate);
  }
  return { a, b, op, answer, options: Array.from(opts).sort(() => Math.random() - 0.5) };
}

export function MathsGameFolder({ lang }: MathsGameFolderProps) {
  const [op, setOp] = useState<OpType>('+');
  const [diff, setDiff] = useState<DiffLevel>('easy');
  const [question, setQuestion] = useState<PracticeQuestion>(() => buildQuestion('+', 'easy'));
  const [picked, setPicked] = useState<number | null>(null);
  const [stars, setStars] = useState<number>(() => {
    try {
      return Number(localStorage.getItem(STARS_KEY) || 0) || 0;
    } catch {
      return 0;
    }
  });
  const isHi = lang === 'hi';

  const nextQuestion = useCallback((nextOp: OpType = op, nextDiff: DiffLevel = diff) => {
    setPicked(null);
    setQuestion(buildQuestion(nextOp, nextDiff));
  }, [op, diff]);

  const handleAnswer = (choice: number) => {
    if (picked !== null) return;
    setPicked(choice);
    if (choice === question.answer) {
      playChime('correct');
      const nextStars = stars + 1;
      setStars(nextStars);
      try {
        localStorage.setItem(STARS_KEY, String(nextStars));
      } catch {
        // Ignore storage restrictions
      }
      speakText(
        isHi
          ? `शाबाश! बिल्कुल सही उत्तर ${question.answer} है।`
          : `Awesome! ${question.answer} is correct.`,
        lang
      );
    } else {
      playChime('wrong');
      speakText(
        isHi
          ? `कोई बात नहीं। सही उत्तर ${question.answer} है।`
          : `Good try! The correct answer is ${question.answer}.`,
        lang
      );
    }
  };

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          {(['+', '-', '×', '÷'] as OpType[]).map((sym) => (
            <button
              key={sym}
              type="button"
              onClick={() => {
                setOp(sym);
                nextQuestion(sym, diff);
              }}
              className={`btn-3d h-11 w-12 text-xl ${op === sym ? 'btn-violet' : 'btn-white'}`}
              aria-label={sym}
            >
              {sym}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => {
                setDiff('easy');
                nextQuestion(op, 'easy');
              }}
              className={`btn-3d px-3.5 py-2 text-xs ${diff === 'easy' ? 'btn-amber' : 'btn-white'}`}
            >
              {isHi ? 'आसान' : 'Easy'}
            </button>
            <button
              type="button"
              onClick={() => {
                setDiff('medium');
                nextQuestion(op, 'medium');
              }}
              className={`btn-3d px-3.5 py-2 text-xs ${diff === 'medium' ? 'btn-amber' : 'btn-white'}`}
            >
              {isHi ? 'चुनौती' : 'Challenge'}
            </button>
          </div>
          <div className="flex items-center gap-1 font-display text-sm font-bold text-amber-700 tabular-nums">
            <Star className="h-5 w-5 fill-amber-400 text-amber-500" aria-hidden="true" />
            <span>{stars}</span>
          </div>
        </div>
      </div>

      <div className="panel-3d p-6 text-center sm:p-8">
        <div className="mt-2 font-display text-5xl font-bold text-[#2b2140] tabular-nums sm:text-6xl">
          {question.a} {question.op} {question.b} = ?
        </div>

        <div className="mt-7 grid grid-cols-2 gap-4">
          {question.options.map((opt) => {
            const isRight = opt === question.answer;
            const isChosen = picked === opt;
            let styleClass = 'btn-white text-[#2b2140]';
            if (picked !== null) {
              if (isRight) styleClass = 'btn-green';
              else if (isChosen) styleClass = 'btn-rose';
            }
            return (
              <button
                key={opt}
                type="button"
                onClick={() => handleAnswer(opt)}
                className={`btn-3d py-5 text-3xl tabular-nums ${styleClass}`}
              >
                {opt}
              </button>
            );
          })}
        </div>

        <div className="mt-6 flex min-h-[2.75rem] flex-col items-center justify-center gap-3 sm:flex-row">
          {picked !== null && (
            <p
              className={`font-display text-lg font-bold ${
                picked === question.answer ? 'text-emerald-700' : 'text-rose-600'
              }`}
            >
              {picked === question.answer
                ? isHi
                  ? 'शाबाश! बिल्कुल सही उत्तर!'
                  : 'Awesome! Correct answer!'
                : isHi
                  ? `सही उत्तर ${question.answer} है।`
                  : `The right answer is ${question.answer}.`}
            </p>
          )}
          <button
            type="button"
            onClick={() => nextQuestion()}
            className="btn-3d btn-violet px-5 py-2.5 text-sm"
          >
            <RefreshCw className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{isHi ? 'अगला सवाल' : 'Next Question'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
