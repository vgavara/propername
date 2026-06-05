import { expect } from 'chai';
import { toNameCase } from '../src/index';

describe('toNameCase', () => {
  describe('edge cases', () => {
    it('returns empty string for empty input', () => {
      expect(toNameCase('')).to.equal('');
    });
    it('handles a single character', () => {
      expect(toNameCase('a')).to.equal('A');
    });
    it('handles a single all-lowercase word', () => {
      expect(toNameCase('smith')).to.equal('Smith');
    });
    it('handles a single all-uppercase word', () => {
      expect(toNameCase('SMITH')).to.equal('Smith');
    });
    it('handles leading whitespace without advancing word position when trim is false', () => {
      expect(toNameCase(' van morrison', false)).to.equal(' Van Morrison');
    });
    it('trims leading and trailing whitespace by default', () => {
      expect(toNameCase('  john smith  ')).to.equal('John Smith');
    });
    it('trims leading whitespace and treats first word correctly', () => {
      expect(toNameCase('  van morrison')).to.equal('Van Morrison');
    });
    it('preserves leading and trailing whitespace when trim is false', () => {
      expect(toNameCase('  john smith  ', false)).to.equal('  John Smith  ');
    });
    it('returns empty string for whitespace-only input when trim is true', () => {
      expect(toNameCase('   ')).to.equal('');
    });
  });

  describe('basic capitalization', () => {
    it('capitalizes first letter of each word', () => {
      expect(toNameCase('john smith')).to.equal('John Smith');
    });
    it('lowercases non-initial letters', () => {
      expect(toNameCase('JOHN SMITH')).to.equal('John Smith');
    });
    it('handles mixed-case input', () => {
      expect(toNameCase('jOhN sMiTh')).to.equal('John Smith');
    });
    it('collapses multiple spaces between words by default', () => {
      expect(toNameCase('john  smith')).to.equal('John Smith');
    });
    it('preserves multiple spaces between words when trim is false', () => {
      expect(toNameCase('john  smith', false)).to.equal('John  Smith');
    });
  });

  describe('particles — Dutch', () => {
    it('lowercases "van"', () => {
      expect(toNameCase('ludwig van beethoven')).to.equal('Ludwig van Beethoven');
    });
    it('lowercases "de"', () => {
      expect(toNameCase('jan de vries')).to.equal('Jan de Vries');
    });
    it('lowercases "van der"', () => {
      expect(toNameCase('peter van der berg')).to.equal('Peter van der Berg');
    });
    it('lowercases "van den"', () => {
      expect(toNameCase('anna van den broek')).to.equal('Anna van den Broek');
    });
    it('lowercases "ten" and "ter"', () => {
      expect(toNameCase('henk ten holt')).to.equal('Henk ten Holt');
      expect(toNameCase('henk ter holt')).to.equal('Henk ter Holt');
    });
  });

  describe('particles — German', () => {
    it('lowercases "von"', () => {
      expect(toNameCase('otto von bismarck')).to.equal('Otto von Bismarck');
    });
    it('lowercases "zu"', () => {
      expect(toNameCase('kaspar zu rhein')).to.equal('Kaspar zu Rhein');
    });
  });

  describe('particles — French / Italian / Spanish / Portuguese', () => {
    it('lowercases "de"', () => {
      expect(toNameCase('charles de gaulle')).to.equal('Charles de Gaulle');
    });
    it('lowercases "di"', () => {
      expect(toNameCase('leonardo di caprio')).to.equal('Leonardo di Caprio');
    });
    it('lowercases "del"', () => {
      expect(toNameCase('andrea del verrocchio')).to.equal('Andrea del Verrocchio');
    });
    it('lowercases "da"', () => {
      expect(toNameCase('leonardo da vinci')).to.equal('Leonardo da Vinci');
    });
    it('lowercases "le" and "la"', () => {
      expect(toNameCase('jean le blanc')).to.equal('Jean le Blanc');
      expect(toNameCase('jean la blanc')).to.equal('Jean la Blanc');
    });
    it('lowercases "dos" and "das"', () => {
      expect(toNameCase('pedro dos santos')).to.equal('Pedro dos Santos');
      expect(toNameCase('maria das neves')).to.equal('Maria das Neves');
    });
  });

  describe('particles — Welsh', () => {
    it('lowercases "ap"', () => {
      expect(toNameCase('gruffudd ap cynan')).to.equal('Gruffudd ap Cynan');
    });
    it('lowercases "ab"', () => {
      expect(toNameCase('gruffudd ab owen')).to.equal('Gruffudd ab Owen');
    });
    it('lowercases "ferch" and "verch"', () => {
      expect(toNameCase('gwenllian ferch gruffudd')).to.equal('Gwenllian ferch Gruffudd');
      expect(toNameCase('gwenllian verch gruffudd')).to.equal('Gwenllian verch Gruffudd');
    });
  });

  describe('particles — Arabic (romanized)', () => {
    it('lowercases "al"', () => {
      expect(toNameCase('husain al rashid')).to.equal('Husain al Rashid');
    });
    it('lowercases "el"', () => {
      expect(toNameCase('husain el rashid')).to.equal('Husain el Rashid');
    });
    it('lowercases "ibn"', () => {
      expect(toNameCase('ahmad ibn battuta')).to.equal('Ahmad ibn Battuta');
    });
    it('lowercases "bin" and "bint"', () => {
      expect(toNameCase('ahmad bin ali')).to.equal('Ahmad bin Ali');
      expect(toNameCase('fatima bint ali')).to.equal('Fatima bint Ali');
    });
    it('lowercases "abu"', () => {
      expect(toNameCase('husain abu bakr')).to.equal('Husain abu Bakr');
    });
  });

  describe('particle at start of string', () => {
    it('capitalizes a particle when it is the first word', () => {
      expect(toNameCase('van morrison')).to.equal('Van Morrison');
    });
    it('capitalizes a particle when it is the only word', () => {
      expect(toNameCase('van')).to.equal('Van');
    });
  });

  describe('Mc / Mac prefix', () => {
    it('applies "mc" prefix', () => {
      expect(toNameCase('mcdonald')).to.equal('McDonald');
    });
    it('applies "mac" prefix', () => {
      expect(toNameCase('macgregor')).to.equal('MacGregor');
    });
    it('applies "mac" prefix in full name', () => {
      expect(toNameCase('angus macgregor')).to.equal('Angus MacGregor');
    });
    it('applies "mc" prefix in full name', () => {
      expect(toNameCase('donald mcdonald')).to.equal('Donald McDonald');
    });
    it('does not apply prefix to standalone "mac"', () => {
      expect(toNameCase('mac')).to.equal('Mac');
    });
    it('does not apply prefix to standalone "mc"', () => {
      expect(toNameCase('mc')).to.equal('Mc');
    });
  });

  describe('apostrophe variants', () => {
    it("handles standard apostrophe U+0027 in O'Connor", () => {
      expect(toNameCase("o'connor")).to.equal("O'Connor");
    });
    it('handles right single quotation mark U+2019', () => {
      expect(toNameCase('o\u2019connor')).to.equal('O\u2019Connor');
    });
    it('handles modifier letter apostrophe U+02BC', () => {
      expect(toNameCase('o\u02BCconnor')).to.equal('O\u02BCConnor');
    });
    it("handles French d' elision", () => {
      expect(toNameCase("maria d'este")).to.equal("Maria d'Este");
    });
    it("handles French l' elision", () => {
      expect(toNameCase("jean l'herbe")).to.equal("Jean l'Herbe");
    });
  });

  describe('hyphenated names', () => {
    it('capitalizes each part of a hyphenated name', () => {
      expect(toNameCase('goodfellow-smith')).to.equal('Goodfellow-Smith');
    });
    it('applies Mac prefix within a hyphenated part', () => {
      expect(toNameCase('goodfellow-mcdonald')).to.equal('Goodfellow-McDonald');
    });
    it('applies particles within a hyphenated name', () => {
      expect(toNameCase('jean-de-la-fontaine')).to.equal('Jean-de-la-Fontaine');
    });
    it('handles all-uppercase hyphenated input', () => {
      expect(toNameCase('GOODFELLOW-SMITH')).to.equal('Goodfellow-Smith');
    });
  });

  describe('complex cases', () => {
    it('handles particle + hyphenated name', () => {
      expect(toNameCase('marie-anne van der berg')).to.equal('Marie-Anne van der Berg');
    });
    it('handles Mac prefix combined with apostrophe', () => {
      expect(toNameCase("fiona macintyre-o'brien")).to.equal("Fiona MacIntyre-O'Brien");
    });
    it('handles multiple particles in sequence', () => {
      expect(toNameCase('jan van de vries')).to.equal('Jan van de Vries');
    });
    it('handles all-uppercase full name with particle', () => {
      expect(toNameCase('LUDWIG VAN BEETHOVEN')).to.equal('Ludwig van Beethoven');
    });
  });
});
