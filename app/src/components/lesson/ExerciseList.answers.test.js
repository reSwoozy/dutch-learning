import { describe, it, expect } from 'vitest';
import { normalizeAnswer, isTextCorrect } from '@/components/lesson/ExerciseList.jsx';

describe('normalizeAnswer', () => {
  it('lowercases, strips punctuation and collapses whitespace', () => {
    expect(normalizeAnswer('Hallo. Ik ben Anna.')).toBe('hallo ik ben anna');
    expect(normalizeAnswer('  Hallo,   ik   heet  Anna!  ')).toBe('hallo ik heet anna');
  });
});

describe('isTextCorrect', () => {
  const item = { answer: 'Hallo, ik heet Anna' };

  it('accepts the exact answer regardless of punctuation and case', () => {
    expect(isTextCorrect(item, 'hallo ik heet anna')).toBe(true);
    expect(isTextCorrect(item, 'Hallo. Ik heet Anna.')).toBe(true);
  });

  it('accepts any of the listed answers[]', () => {
    const multi = { answers: ['Ik heet Anton', 'Mijn naam is Anton'] };
    expect(isTextCorrect(multi, 'mijn naam is anton')).toBe(true);
  });

  it('rejects a genuinely different wording', () => {
    expect(isTextCorrect(item, 'hey mijn naam is anna')).toBe(false);
  });

  it('rejects an empty answer', () => {
    expect(isTextCorrect(item, '')).toBe(false);
    expect(isTextCorrect(item, '   ')).toBe(false);
  });
});

describe('override contract', () => {
  it('a user override flips a rejected answer to correct', () => {
    const item = { answer: 'Hallo, ik heet Anna' };
    const userAns = 'hey mijn naam is anna';
    const overridden = true;
    // mirrors the effective-correctness rule used in ExerciseList
    const effective = overridden || isTextCorrect(item, userAns);
    expect(isTextCorrect(item, userAns)).toBe(false);
    expect(effective).toBe(true);
  });
});
