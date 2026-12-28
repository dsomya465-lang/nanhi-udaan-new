import { useState } from 'react';
import { CheckCircle2, ShieldAlert, ShieldCheck, Volume2, XCircle } from 'lucide-react';
import type { Lang } from '../../types';
import {
  BODY_PARTS,
  BODY_RULES_EXTRA,
  SAFETY_STEPS,
  SECRETS_VS_SURPRISES,
  TOUCH_EXAMPLES,
  TOUCH_LESSONS,
  TOUCH_QUIZ,
  TRUSTED_CIRCLE,
} from '../../data/bodySafetyData';
import { playChime } from '../../utils/speech';
import { SafeImage } from '../SafeImage';

export type BodyTab = 'parts' | 'touch';

interface BodySafetyFolderProps {
  lang: Lang;
  tab: BodyTab;
  onTabChange: (tab: BodyTab) => void;
  activeId: string | null;
  onSpeakOne: (id: string, text: string, itemLang?: Lang) => void;
}

export function BodySafetyFolder({
  lang,
  tab,
  onTabChange,
  activeId,
  onSpeakOne,
}: BodySafetyFolderProps) {
  const isHi = lang === 'hi';
  const [quizAnswers, setQuizAnswers] = useState<Record<string, boolean>>({});

  const goodExamples = TOUCH_EXAMPLES.filter((e) => e.safe);
  const badExamples = TOUCH_EXAMPLES.filter((e) => !e.safe);

  const handleQuizPick = (id: string, pickedGood: boolean, isGood: boolean, explain: string) => {
    setQuizAnswers((prev) => ({ ...prev, [id]: pickedGood }));
    const right = pickedGood === isGood;
    playChime(right ? 'correct' : 'wrong');
    onSpeakOne(
      id,
      right ? explain : isHi ? `एक बार फिर सोचिए! ${explain}` : `Let’s think together! ${explain}`
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar" role="tablist">
        <button type="button" role="tab" aria-selected={tab === 'parts'} onClick={() => onTabChange('parts')} className={`btn-3d shrink-0 px-5 py-2.5 text-sm ${tab === 'parts' ? 'btn-pink' : 'btn-white'}`}>
          {isHi ? 'शरीर के अंग और काम' : 'Body Parts & Work'}
        </button>
        <button type="button" role="tab" aria-selected={tab === 'touch'} onClick={() => onTabChange('touch')} className={`btn-3d shrink-0 px-5 py-2.5 text-sm ${tab === 'touch' ? 'btn-green' : 'btn-white'}`}>
          {isHi ? 'गुड टच व बैड टच (पूरी सुरक्षा)' : 'Good & Bad Touch Safety'}
        </button>
      </div>

      {tab === 'parts' && (
        <div className="space-y-6">
          <div className="mx-auto max-w-xl overflow-hidden rounded-3xl border-4 border-white bg-[#fff9f0] shadow-[0_10px_28px_-12px_rgba(219,39,119,0.28)]">
            <SafeImage src="/src/assets/images/body_parts_3d_kid_1798483064379.jpg" alt={isHi ? 'शरीर के अंग' : 'Smiling child showing body parts'} className="aspect-[4/3] w-full object-cover" aspectClass="aspect-[4/3]" />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {BODY_PARTS.map((bp) => {
              const speaking = activeId === bp.id;
              const txt = isHi ? `${bp.name.hi}। अंग्रेज़ी में ${bp.name.en}। काम: ${bp.work.hi}` : `${bp.name.en}. In Hindi: ${bp.name.hi}. Work: ${bp.work.en}`;
              return (
                <button key={bp.id} type="button" data-ap-id={bp.id} onClick={() => onSpeakOne(bp.id, txt)} style={{ backgroundColor: bp.bg, ['--card-lip' as string]: '#e5d2e3' }} className={`card-3d card-3d-hover flex items-start gap-4 p-4 text-left cursor-pointer ${speaking ? 'is-speaking-active' : ''}`}>
                  <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border-2 border-white bg-white/90 text-4xl shadow-sm" aria-hidden="true">{bp.icon}</span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <h3 className="font-display text-lg font-bold text-[#2b2140]">{isHi ? bp.name.hi : bp.name.en}</h3>
                      <span className="text-xs font-bold text-pink-700">{isHi ? bp.name.en : bp.name.hi}</span>
                    </div>
                    <p className="mt-1 text-xs sm:text-sm font-medium leading-relaxed text-[#4b3e60]">
                      <strong className="text-purple-700">{isHi ? 'काम: ' : 'Work: '}</strong>
                      {isHi ? bp.work.hi : bp.work.en}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {tab === 'touch' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {TOUCH_LESSONS.map((tc) => {
              const speaking = activeId === tc.id;
              const txt = isHi ? `${tc.title.hi}। ${tc.meaning.hi}। उदाहरण: ${tc.examples.hi}` : `${tc.title.en}. ${tc.meaning.en} Examples: ${tc.examples.en}`;
              return (
                <button key={tc.id} type="button" data-ap-id={tc.id} onClick={() => onSpeakOne(tc.id, txt)} style={{ backgroundColor: tc.bg, ['--card-lip' as string]: tc.safe ? '#86efac' : '#fca5a5' }} className={`card-3d card-3d-hover flex flex-col overflow-hidden p-5 text-left cursor-pointer ${speaking ? 'is-speaking-active' : ''}`}>
                  {tc.image && (
                    <div className="overflow-hidden rounded-2xl border-2 border-white bg-white">
                      <SafeImage src={tc.image} alt={isHi ? tc.title.hi : tc.title.en} className="aspect-[4/3] w-full object-cover" aspectClass="aspect-[4/3]" />
                    </div>
                  )}
                  <div className="mt-4 flex items-center gap-2">
                    {tc.safe ? <ShieldCheck className="h-6 w-6 shrink-0 text-emerald-700" aria-hidden="true" /> : <ShieldAlert className="h-6 w-6 shrink-0 text-rose-700" aria-hidden="true" />}
                    <h3 className={`font-display text-2xl font-bold ${tc.safe ? 'text-emerald-800' : 'text-rose-800'}`}>{isHi ? tc.title.hi : tc.title.en}</h3>
                  </div>
                  <p className="mt-2 text-sm sm:text-base font-bold leading-relaxed text-[#2b2140]">{isHi ? tc.meaning.hi : tc.meaning.en}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#463a5c]">{isHi ? tc.examples.hi : tc.examples.en}</p>
                </button>
              );
            })}
          </div>

          <div className="panel-3d p-5 sm:p-6">
            <h3 className="text-center font-display text-2xl font-bold text-[#2b2140]">{isHi ? 'सुरक्षा के 3 सुनहरे नियम (ना • दूर जाओ • बताओ)' : '3 Golden Safety Rules (NO • GO • TELL)'}</h3>
            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
              {SAFETY_STEPS.map((st) => {
                const txt = isHi ? `${st.title.hi}। ${st.desc.hi}` : `${st.title.en}. ${st.desc.en}`;
                return (
                  <button key={st.id} type="button" data-ap-id={st.id} onClick={() => onSpeakOne(st.id, txt)} style={{ backgroundColor: st.color }} className={`card-3d card-3d-hover flex flex-col items-center p-5 text-center cursor-pointer ${activeId === st.id ? 'is-speaking-active' : ''}`}>
                    <span className="flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-white bg-white text-4xl shadow-sm">{st.icon}</span>
                    <div className="mt-3 font-display text-lg font-bold text-[#2b2140]">{st.step}. {isHi ? st.title.hi : st.title.en}</div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#463a5c]">{isHi ? st.desc.hi : st.desc.en}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="flex items-center gap-2 px-1 font-display text-xl font-bold text-emerald-800 sm:text-2xl">
              <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
              <span>{isHi ? 'गुड टच के 6 उदाहरण (सुरक्षित स्पर्श)' : '6 Examples of Good Touch (Safe)'}</span>
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {goodExamples.map((ex) => (
                <button key={ex.id} type="button" data-ap-id={ex.id} onClick={() => onSpeakOne(ex.id, isHi ? `गुड टच: ${ex.title.hi}। ${ex.desc.hi}` : `Good Touch: ${ex.title.en}. ${ex.desc.en}`)} style={{ backgroundColor: '#ecfdf5', ['--card-lip' as string]: '#86efac' }} className={`card-3d card-3d-hover flex items-start gap-3.5 p-4 text-left cursor-pointer ${activeId === ex.id ? 'is-speaking-active' : ''}`}>
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border-2 border-white bg-white text-3xl shadow-sm">{ex.icon}</span>
                  <div>
                    <h4 className="font-display text-base font-bold text-emerald-900 sm:text-lg">{isHi ? ex.title.hi : ex.title.en}</h4>
                    <p className="mt-1 text-xs leading-relaxed text-[#3d4d44] sm:text-sm">{isHi ? ex.desc.hi : ex.desc.en}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="flex items-center gap-2 px-1 font-display text-xl font-bold text-rose-800 sm:text-2xl">
              <XCircle className="h-6 w-6 shrink-0" aria-hidden="true" />
              <span>{isHi ? 'बैड टच के 6 चेतावनी संकेत (तुरंत "ना" कहें)' : '6 Bad Touch Warning Signs (Say NO)'}</span>
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {badExamples.map((ex) => (
                <button key={ex.id} type="button" data-ap-id={ex.id} onClick={() => onSpeakOne(ex.id, isHi ? `बैड टच चेतावनी: ${ex.title.hi}। ${ex.desc.hi}` : `Bad Touch Warning: ${ex.title.en}. ${ex.desc.en}`)} style={{ backgroundColor: '#fff1f2', ['--card-lip' as string]: '#fca5a5' }} className={`card-3d card-3d-hover flex items-start gap-3.5 p-4 text-left cursor-pointer ${activeId === ex.id ? 'is-speaking-active' : ''}`}>
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border-2 border-white bg-white text-3xl shadow-sm">{ex.icon}</span>
                  <div>
                    <h4 className="font-display text-base font-bold text-rose-900 sm:text-lg">{isHi ? ex.title.hi : ex.title.en}</h4>
                    <p className="mt-1 text-xs leading-relaxed text-[#52393d] sm:text-sm">{isHi ? ex.desc.hi : ex.desc.en}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="panel-3d space-y-5 p-5 sm:p-6">
            <div className="mx-auto max-w-2xl overflow-hidden rounded-3xl border-4 border-white bg-[#f0f9ff] shadow-md">
              <SafeImage src="/src/assets/images/safe_body_boundary_3d_1798487450831.jpg" alt={isHi ? 'मेरे शरीर की सुरक्षा' : 'Kids showing safe body boundaries'} className="aspect-[16/9] w-full object-cover" aspectClass="aspect-[16/9]" />
            </div>
            <h3 className="text-center font-display text-2xl font-bold text-[#2b2140]">{isHi ? 'मेरा शरीर, मेरी मर्ज़ी (4 ज़रूरी नियम)' : 'My Body, My Rules (4 Important Lessons)'}</h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {BODY_RULES_EXTRA.map((br) => (
                <button key={br.id} type="button" data-ap-id={br.id} onClick={() => onSpeakOne(br.id, isHi ? `${br.title.hi}। ${br.desc.hi}` : `${br.title.en}. ${br.desc.en}`)} style={{ backgroundColor: br.bg, ['--card-lip' as string]: '#ddd6fe' }} className={`card-3d card-3d-hover flex items-start gap-4 p-4 text-left cursor-pointer ${activeId === br.id ? 'is-speaking-active' : ''}`}>
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border-2 border-white bg-white text-3xl shadow-sm">{br.icon}</span>
                  <div>
                    <h4 className="font-display text-lg font-bold text-[#2b2140]">{isHi ? br.title.hi : br.title.en}</h4>
                    <p className="mt-1 text-sm leading-relaxed text-[#4b3e60]">{isHi ? br.desc.hi : br.desc.en}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="px-1 font-display text-xl font-bold text-[#2b2140] sm:text-2xl">{isHi ? 'अच्छा सरप्राइज़ बनाम बुरा सीक्रेट' : 'Good Surprises vs. Bad Secrets'}</h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {SECRETS_VS_SURPRISES.map((item) => (
                <button key={item.id} type="button" data-ap-id={item.id} onClick={() => onSpeakOne(item.id, isHi ? `${item.title.hi}। ${item.meaning.hi}। ${item.example.hi}` : `${item.title.en}. ${item.meaning.en} ${item.example.en}`)} style={{ backgroundColor: item.isGood ? '#ecfdf5' : '#fffbeb', ['--card-lip' as string]: item.isGood ? '#86efac' : '#fde047' }} className={`card-3d card-3d-hover flex items-start gap-4 p-5 text-left cursor-pointer ${activeId === item.id ? 'is-speaking-active' : ''}`}>
                  <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border-2 border-white bg-white text-4xl shadow-sm">{item.icon}</span>
                  <div>
                    <h4 className={`font-display text-xl font-bold ${item.isGood ? 'text-emerald-800' : 'text-amber-900'}`}>{isHi ? item.title.hi : item.title.en}</h4>
                    <p className="mt-1 text-sm font-bold text-[#2b2140]">{isHi ? item.meaning.hi : item.meaning.en}</p>
                    <p className="mt-1 text-sm leading-relaxed text-[#4b3e60]">{isHi ? item.example.hi : item.example.en}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="panel-3d space-y-5 p-5 sm:p-6">
            <div className="mx-auto max-w-2xl overflow-hidden rounded-3xl border-4 border-white bg-[#fffbeb] shadow-md">
              <SafeImage src="/src/assets/images/trusted_circle_3d_1798487453763.jpg" alt={isHi ? 'मेरा सुरक्षित परिवार और शिक्षक' : 'Child safe circle with loving family and teacher'} className="aspect-[16/9] w-full object-cover" aspectClass="aspect-[16/9]" />
            </div>
            <div className="text-center">
              <h3 className="font-display text-2xl font-bold text-[#2b2140]">{isHi ? 'मेरा सुरक्षा चक्र (इन भरोसेमंद बड़ों को बताएं)' : 'My Safe Circle (Trusted Adults I Can Tell)'}</h3>
              <p className="mt-1 text-sm font-medium text-[#5c4f73]">{isHi ? 'अगर एक बड़ा न सुने, तो दूसरे भरोसेमंद बड़े को ज़रूर बताएं!' : 'If one adult does not listen, keep telling another trusted adult until you get help!'}</p>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {TRUSTED_CIRCLE.map((tr) => (
                <button key={tr.id} type="button" data-ap-id={tr.id} onClick={() => onSpeakOne(tr.id, isHi ? `${tr.name.hi}। ${tr.role.hi}` : `${tr.name.en}. ${tr.role.en}`)} style={{ backgroundColor: tr.bg, ['--card-lip' as string]: '#e5d2e3' }} className={`card-3d card-3d-hover flex items-center gap-3.5 p-4 text-left cursor-pointer ${activeId === tr.id ? 'is-speaking-active' : ''}`}>
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border-2 border-white bg-white text-3xl shadow-sm">{tr.icon}</span>
                  <div>
                    <h4 className="font-display text-base font-bold text-[#2b2140] sm:text-lg">{isHi ? tr.name.hi : tr.name.en}</h4>
                    <p className="text-xs leading-relaxed text-[#4b3e60] sm:text-sm">{isHi ? tr.role.hi : tr.role.en}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="panel-3d space-y-5 p-5 sm:p-6">
            <div className="text-center">
              <h3 className="font-display text-2xl font-bold text-[#2b2140]">{isHi ? 'छोटा सुरक्षा खेल: बताओ गुड टच है या बैड टच?' : 'Practice Game: Is It Good Touch or Bad Touch?'}</h3>
              <p className="mt-1 text-sm font-medium text-[#5c4f73]">{isHi ? 'हर स्थिति पढ़कर या सुनकर सही बटन चुनें!' : 'Tap the speaker to listen, then choose Good Touch or Bad Touch!'}</p>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {TOUCH_QUIZ.map((q) => {
                const picked = quizAnswers[q.id];
                const answered = picked !== undefined;
                const isCorrect = answered && picked === q.isGood;
                const scenarioTxt = isHi ? q.scenario.hi : q.scenario.en;
                const explainTxt = isHi ? q.explain.hi : q.explain.en;
                return (
                  <div key={q.id} className={`card-3d flex flex-col justify-between gap-4 p-4 ${activeId === q.id ? 'is-speaking-active' : ''}`} style={{ backgroundColor: answered ? (isCorrect ? '#ecfdf5' : '#fffbeb') : '#faf5ff' }}>
                    <div className="flex items-start gap-3">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 border-white bg-white text-3xl shadow-sm">{q.icon}</span>
                      <div className="flex-1">
                        <p className="font-display text-sm font-bold leading-snug text-[#2b2140] sm:text-base">{scenarioTxt}</p>
                        <button type="button" onClick={() => onSpeakOne(q.id, scenarioTxt)} className="mt-1.5 inline-flex cursor-pointer items-center gap-1 rounded-lg bg-white/90 px-2.5 py-1 text-xs font-bold text-purple-700 shadow-sm hover:bg-white">
                          <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{isHi ? 'सुनें' : 'Listen'}</span>
                        </button>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button type="button" onClick={() => handleQuizPick(q.id, true, q.isGood, explainTxt)} className={`btn-3d py-2.5 text-xs sm:text-sm ${picked === true ? 'btn-green' : 'btn-white'}`}>
                        <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{isHi ? 'गुड टच' : 'Good Touch'}</span>
                      </button>
                      <button type="button" onClick={() => handleQuizPick(q.id, false, q.isGood, explainTxt)} className={`btn-3d py-2.5 text-xs sm:text-sm ${picked === false ? 'btn-rose' : 'btn-white'}`}>
                        <XCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{isHi ? 'बैड टच' : 'Bad Touch'}</span>
                      </button>
                    </div>
                    {answered && (
                      <p className={`rounded-xl px-3 py-2 text-xs font-bold leading-relaxed sm:text-sm ${isCorrect ? 'bg-emerald-100 text-emerald-900' : 'bg-amber-100 text-amber-900'}`}>{explainTxt}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
