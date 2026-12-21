import { describe, it, expect } from 'vitest';
import wordsDeck from '@/content/vocabulary/themes/frequent-words.js';
import phrasesDeck from '@/content/vocabulary/themes/frequent-phrases.js';
import vocabIndex from '@/content/vocabulary/index.js';

const ARTICLES = new Set(['de', 'het', 'een']);
const CONJUNCTIONS = new Set(['en', 'of', 'maar', 'want', 'dus', 'dat', 'als', 'omdat']);

describe('frequent flashcard decks', () => {
  it('keeps the word deck as single words without articles or conjunctions', () => {
    expect(wordsDeck.words).toHaveLength(1000);
    for (const w of wordsDeck.words) {
      expect(w.nl).toBeTruthy();
      expect(w.ru).toBeTruthy();
      expect(w.nl.includes(' ')).toBe(false);
      expect(ARTICLES.has(w.nl)).toBe(false);
      expect(CONJUNCTIONS.has(w.nl)).toBe(false);
      expect(/\d/.test(w.nl)).toBe(false);
    }
  });

  it('keeps the phrase deck as multi-word phrases', () => {
    expect(phrasesDeck.words).toHaveLength(500);
    for (const w of phrasesDeck.words) {
      expect(w.nl).toBeTruthy();
      expect(w.ru).toBeTruthy();
      const tokens = w.nl
        .replace(/[^\p{L}\p{N}'’-]+/gu, ' ')
        .trim()
        .split(/\s+/)
        .filter(Boolean);
      expect(tokens.length).toBeGreaterThanOrEqual(2);
    }
  });

  it('registers both decks in the vocab index', () => {
    const ids = vocabIndex.tiers.themes.map((t) => t.id);
    expect(ids).toContain('themes-frequent-words');
    expect(ids).toContain('themes-frequent-phrases');
    expect(vocabIndex.totalWords).toBe(7411);
  });
});
