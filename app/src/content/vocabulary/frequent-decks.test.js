import { describe, it, expect } from 'vitest';
import wordsDeck from '@/content/vocabulary/themes/frequent-words.js';
import phrasesDeck from '@/content/vocabulary/themes/frequent-phrases.js';
import vocabIndex from '@/content/vocabulary/index.js';

const ARTICLES = new Set(['de', 'het', 'een']);
const CONJUNCTIONS = new Set(['en', 'of', 'maar', 'want', 'dus', 'dat', 'als', 'omdat']);
const BAD_RU = new Set(['Ан', 'Солнце']);

describe('frequent flashcard decks', () => {
  it('keeps the word deck as 1000-3000 single words without articles or conjunctions', () => {
    expect(wordsDeck.words.length).toBeGreaterThanOrEqual(1000);
    expect(wordsDeck.words.length).toBeLessThanOrEqual(3000);
    const seen = new Set();
    for (const w of wordsDeck.words) {
      expect(w.nl).toBeTruthy();
      expect(w.ru).toBeTruthy();
      expect(BAD_RU.has(w.ru)).toBe(false);
      expect(w.nl.includes(' ')).toBe(false);
      expect(ARTICLES.has(w.nl)).toBe(false);
      expect(w.nl).not.toBe("'n");
      expect(CONJUNCTIONS.has(w.nl)).toBe(false);
      expect(/\d/.test(w.nl)).toBe(false);
      expect(seen.has(w.nl)).toBe(false);
      seen.add(w.nl);
    }
    const een = wordsDeck.words.find((w) => w.nl === 'één');
    expect(een?.ru).toBe('один');
    const zon = wordsDeck.words.find((w) => w.nl === "zo'n");
    expect(zon?.ru).toMatch(/такой/);
    expect(wordsDeck.words.find((w) => w.nl === 'geweest')?.ru).toMatch(/был/);
    expect(wordsDeck.words.find((w) => w.nl === 'heb')?.ru).toBe('имею');
    expect(wordsDeck.words.find((w) => w.nl === 'volgen')?.ru).toMatch(/следовать/);
  });

  it('keeps the phrase deck as multi-word phrases with Russian translations', () => {
    expect(phrasesDeck.words.length).toBeGreaterThanOrEqual(400);
    for (const w of phrasesDeck.words) {
      expect(w.nl).toBeTruthy();
      expect(w.ru).toBeTruthy();
      expect(w.ru).not.toMatch(/Подписывайтесь|задолбался|Гром вверх|Я знаю много/);
      const tokens = w.nl
        .replace(/[^\p{L}\p{N}'’-]+/gu, ' ')
        .trim()
        .split(/\s+/)
        .filter(Boolean);
      expect(tokens.length).toBeGreaterThanOrEqual(2);
    }
    const follow = phrasesDeck.words.find((w) => w.nl === 'Volg mij.');
    expect(follow?.ru).toBe('Следуй за мной.');
  });

  it('registers both decks in the vocab index', () => {
    const ids = vocabIndex.tiers.themes.map((t) => t.id);
    expect(ids).toContain('themes-frequent-words');
    expect(ids).toContain('themes-frequent-phrases');
    const words = vocabIndex.tiers.themes.find((t) => t.slug === 'frequent-words');
    const phrases = vocabIndex.tiers.themes.find((t) => t.slug === 'frequent-phrases');
    expect(words.wordCount).toBe(wordsDeck.words.length);
    expect(phrases.wordCount).toBe(phrasesDeck.words.length);
    expect(vocabIndex.totalWords).toBeGreaterThan(7411);
  });
});
