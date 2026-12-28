import { useMemo, useState } from 'react';
import type { Lang } from '../../types';
import {
  getEnglishNumberWord,
  getTableSpeakText,
  HI_NUMBERS,
} from '../../data/mathsData';

export type NumTab = 'numbers' | 'tables';

interface NumbersTablesFolderProps {
  lang: Lang;
  tab: NumTab;
  onTabChange: (tab: NumTab) => void;
  tableNum?: number;
  onTableNumChange?: (num: number) => void;
  activeId: string | null;
  onSpeakOne: (id: string, text: string, itemLang?: Lang) => void;
}

export function NumbersTablesFolder({
  lang,
  tab,
  onTabChange,
  tableNum: controlledTable,
  onTableNumChange,
  activeId,
  onSpeakOne,
}: NumbersTablesFolderProps) {
  const [localTable, setLocalTable] = useState<number>(2);
  const tableNum = controlledTable ?? localTable;
  const setTableNum = onTableNumChange ?? setLocalTable;

  const isHi = lang === 'hi';
  const numbersList = useMemo(() => Array.from({ length: 100 }, (_, i) => i + 1), []);
  const tableRows = useMemo(() => Array.from({ length: 10 }, (_, i) => i + 1), []);

  return (
    <div className="space-y-6">
      <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'numbers'}
          onClick={() => onTabChange('numbers')}
          className={`btn-3d px-4 py-2.5 text-sm ${tab === 'numbers' ? 'btn-green' : 'btn-white'}`}
        >
          {isHi ? 'गिनती 1–100' : 'Numbers 1–100'}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'tables'}
          onClick={() => onTabChange('tables')}
          className={`btn-3d px-4 py-2.5 text-sm ${tab === 'tables' ? 'btn-green' : 'btn-white'}`}
        >
          {isHi ? 'पहाड़े 2–20' : 'Tables 2–20'}
        </button>
      </div>

      {tab === 'numbers' && (
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-10">
          {numbersList.map((n) => {
            const id = `num-${n}`;
            const speaking = activeId === id;
            const label = isHi ? HI_NUMBERS[n] : getEnglishNumberWord(n);
            return (
              <button
                key={n}
                type="button"
                data-ap-id={id}
                onClick={() => onSpeakOne(id, `${n}, ${label}`)}
                style={{ ['--card-lip' as string]: '#bfe8d5' }}
                className={`card-3d card-3d-hover flex flex-col items-center justify-center p-2.5 text-center cursor-pointer ${
                  speaking ? 'is-speaking-active' : ''
                }`}
              >
                <span className="font-display text-2xl font-bold text-emerald-700 tabular-nums">
                  {n}
                </span>
                <span className="mt-0.5 text-[11px] font-semibold text-[#534668] leading-tight">
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {tab === 'tables' && (
        <div className="space-y-5">
          <div className="panel-3d p-4">
            <div className="mb-2.5 text-xs font-semibold text-[#675b7c]">
              {isHi ? 'पहाड़ा चुनें (2 से 20)' : 'Select Table (2 to 20)'}
            </div>
            <div className="flex flex-wrap gap-2">
              {Array.from({ length: 19 }, (_, i) => i + 2).map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setTableNum(num)}
                  className={`flex h-11 w-11 items-center justify-center rounded-xl font-display text-base font-bold tabular-nums transition-all cursor-pointer ${
                    tableNum === num
                      ? 'bg-gradient-to-b from-emerald-500 to-emerald-600 text-white shadow-[0_3px_0_0_#047857]'
                      : 'bg-pink-50 text-[#2b2140] hover:bg-pink-100 border border-pink-200'
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {tableRows.map((m) => {
              const id = `tbl-${tableNum}-${m}`;
              const speaking = activeId === id;
              const speakStr = getTableSpeakText(tableNum, m, lang);
              return (
                <button
                  key={id}
                  type="button"
                  data-ap-id={id}
                  onClick={() => onSpeakOne(id, speakStr)}
                  style={{ ['--card-lip' as string]: '#bfe8d5' }}
                  className={`card-3d card-3d-hover flex items-center justify-center px-4 py-4 cursor-pointer ${
                    speaking ? 'is-speaking-active' : ''
                  }`}
                >
                  <span className="font-display text-xl font-bold text-[#2b2140] tabular-nums">
                    {tableNum} × {m} = <span className="text-emerald-700">{tableNum * m}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
