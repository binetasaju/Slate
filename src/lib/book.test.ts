import { describe, expect, it } from 'vitest';
import { activeSheet, addDay, newBook, removeActive, toBook, updateActive } from './book';
import { sampleSheet } from './sample';
import { emptySheet } from './sheet';

const titled = (title: string) => ({ ...emptySheet(), day: { ...emptySheet().day, title } });
const titles = (book: ReturnType<typeof newBook>) => book.days.map((d) => d.sheet.day.title);

describe('shoot days', () => {
  it('adds a day and selects it, keeping the others', () => {
    const book = addDay(newBook(titled('One')), titled('Two'));
    expect(titles(book)).toEqual(['One', 'Two']);
    expect(activeSheet(book).day.title).toBe('Two');
  });

  it('reuses a blank day instead of adding another', () => {
    expect(addDay(addDay(newBook())).days).toHaveLength(1);
  });

  it('edits only the day on screen', () => {
    const book = updateActive(addDay(newBook(titled('One')), titled('Two')), titled('2b'));
    expect(titles(book)).toEqual(['One', '2b']);
  });

  it('deletes the day on screen and always leaves one', () => {
    const book = removeActive(addDay(newBook(titled('One')), titled('Two')));
    expect(titles(book)).toEqual(['One']);
    expect(activeSheet(book).day.title).toBe('One');
    expect(titles(removeActive(book))).toEqual(['']);
  });

  it('survives storage and rejects junk', () => {
    const book = addDay(newBook(sampleSheet()), titled('Two'));
    expect(toBook(JSON.parse(JSON.stringify(book)))).toEqual(book);
    expect(toBook({ days: [null, {}] })).toBeNull();
    expect(toBook('nope')).toBeNull();
  });
});
