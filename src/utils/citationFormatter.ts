export type SourceType = 'book' | 'journal' | 'website' | 'thesis';
export type CitationStyle = 'apa7' | 'mla9' | 'chicago' | 'vancouver' | 'ieee';

export interface CitationInput {
  sourceType: SourceType;
  authors: string; // semicolon or newline separated, e.g. "Budi Santoso; Dewi Lestari"
  year: string;
  title: string;
  publisherOrContainer: string; // Publisher for book, Journal Name for journal, Site Name for website, University for thesis
  city: string;
  volume: string;
  issue: string;
  pages: string;
  urlOrDoi: string;
  accessDate: string;
}

export interface FormattedSegment {
  text: string;
  italic?: boolean;
}

export interface GeneratedCitationResult {
  style: CitationStyle;
  segments: FormattedSegment[];
  plainText: string;
  inText: string;
  sortKey: string;
  strippedTitles: boolean;
}

interface ParsedAuthor {
  first: string;
  last: string;
  initials: string;
  fullName: string;
}

const ACADEMIC_TITLE_REGEX =
  /\b(Prof|Dr|Drs|Dra|Ir|H|Hj|K\.?H|S\.?Pd|M\.?Pd|S\.?Si|M\.?Si|S\.?T|M\.?T|S\.?Kom|M\.?Kom|S\.?E|M\.?M|S\.?H|M\.?H|Ph\.?D|M\.?Sc|B\.?Sc|M\.?Ed|S\.?Sos|M\.?Hum)\.?/gi;

function cleanAuthorPart(raw: string): { cleaned: string; hadTitle: boolean } {
  const before = raw.trim();
  const after = before
    .replace(ACADEMIC_TITLE_REGEX, '')
    .replace(/,\s*,/g, ',')
    .replace(/^,\s*|\s*,$/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  return {
    cleaned: after || before,
    hadTitle: after !== before,
  };
}

export function parseAuthors(rawAuthors: string): {
  authors: ParsedAuthor[];
  strippedTitles: boolean;
} {
  const chunks = rawAuthors
    .split(/[;\n]+/)
    .map((c) => c.trim())
    .filter(Boolean);

  if (chunks.length === 0) {
    return {
      authors: [{ first: '', last: 'Anonim', initials: '', fullName: 'Anonim' }],
      strippedTitles: false,
    };
  }

  let strippedTitles = false;

  const authors = chunks.map((chunk) => {
    const { cleaned, hadTitle } = cleanAuthorPart(chunk);
    if (hadTitle) strippedTitles = true;

    // Handle "Last, First" format if user manually typed a comma
    if (cleaned.includes(',')) {
      const [lastPart, ...rest] = cleaned.split(',');
      const last = lastPart.trim();
      const first = rest.join(' ').trim();
      const initials = first
        .split(/\s+/)
        .filter(Boolean)
        .map((w) => w[0].toUpperCase() + '.')
        .join(' ');
      return {
        first,
        last,
        initials,
        fullName: first ? `${first} ${last}` : last,
      };
    }

    const parts = cleaned.split(/\s+/).filter(Boolean);
    if (parts.length === 1) {
      return {
        first: '',
        last: parts[0],
        initials: '',
        fullName: parts[0],
      };
    }

    const last = parts[parts.length - 1];
    const firstParts = parts.slice(0, -1);
    const first = firstParts.join(' ');
    const initials = firstParts.map((w) => w[0].toUpperCase() + '.').join(' ');

    return {
      first,
      last,
      initials,
      fullName: cleaned,
    };
  });

  return { authors, strippedTitles };
}

function toSentenceCase(text: string): string {
  const trimmed = text.trim();
  if (!trimmed) return '';
  // Preserve acronyms/words after colon if needed; keep simple & clean for Grade 9
  const colonIdx = trimmed.indexOf(':');
  if (colonIdx !== -1) {
    const main = trimmed.slice(0, colonIdx);
    const sub = trimmed.slice(colonIdx + 1).trim();
    const formattedMain = main.charAt(0).toUpperCase() + main.slice(1).toLowerCase();
    const formattedSub = sub ? sub.charAt(0).toUpperCase() + sub.slice(1).toLowerCase() : '';
    return formattedSub ? `${formattedMain}: ${formattedSub}` : formattedMain;
  }
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1).toLowerCase();
}

const MINOR_WORDS = new Set([
  'dan',
  'atau',
  'di',
  'ke',
  'dari',
  'pada',
  'untuk',
  'yang',
  'dalam',
  'terhadap',
  'sebagai',
  'dengan',
  'of',
  'the',
  'and',
  'in',
  'for',
  'to',
  'on',
  'a',
  'an',
]);

function toTitleCase(text: string): string {
  const words = text.trim().split(/\s+/).filter(Boolean);
  return words
    .map((word, idx) => {
      const lower = word.toLowerCase();
      if (idx !== 0 && idx !== words.length - 1 && MINOR_WORDS.has(lower)) {
        return lower;
      }
      return lower.charAt(0).toUpperCase() + lower.slice(1);
    })
    .join(' ');
}

function formatApaAuthors(authors: ParsedAuthor[]): string {
  const formatted = authors.map((a) => (a.initials ? `${a.last}, ${a.initials}` : a.last));
  if (formatted.length === 1) return formatted[0];
  if (formatted.length === 2) return `${formatted[0]}, & ${formatted[1]}`;
  if (formatted.length <= 20) {
    return `${formatted.slice(0, -1).join(', ')}, & ${formatted[formatted.length - 1]}`;
  }
  return `${formatted.slice(0, 19).join(', ')}, ... ${formatted[formatted.length - 1]}`;
}

function formatMlaOrChicagoAuthors(authors: ParsedAuthor[]): string {
  const first = authors[0];
  const firstFmt = first.first ? `${first.last}, ${first.first}` : first.last;
  if (authors.length === 1) return firstFmt;
  if (authors.length === 2) {
    return `${firstFmt}, dan ${authors[1].fullName}`;
  }
  if (authors.length === 3) {
    return `${firstFmt}, ${authors[1].fullName}, dan ${authors[2].fullName}`;
  }
  return `${firstFmt}, dkk.`;
}

function formatVancouverAuthors(authors: ParsedAuthor[]): string {
  const list = authors.slice(0, 6).map((a) => {
    const compactInitials = a.initials.replace(/[.\s]/g, '');
    return compactInitials ? `${a.last} ${compactInitials}` : a.last;
  });
  if (authors.length > 6) {
    return `${list.join(', ')}, dkk.`;
  }
  return list.join(', ');
}

function formatIeeeAuthors(authors: ParsedAuthor[]): string {
  const list = authors.map((a) => (a.initials ? `${a.initials} ${a.last}` : a.last));
  if (list.length === 1) return list[0];
  if (list.length === 2) return `${list[0]} dan ${list[1]}`;
  if (list.length <= 6) {
    return `${list.slice(0, -1).join(', ')}, dan ${list[list.length - 1]}`;
  }
  return `${list[0]} dkk.`;
}

function ensurePeriod(text: string): string {
  const t = text.trim();
  if (!t) return '';
  return /[.!?]$/.test(t) ? t : `${t}.`;
}

function normalizeUrlOrDoi(raw: string): string {
  const t = raw.trim();
  if (!t) return '';
  if (t.startsWith('10.')) return `https://doi.org/${t}`;
  return t;
}

export function generateCitations(
  input: CitationInput,
  indexNumber = 1
): Record<CitationStyle, GeneratedCitationResult> {
  const { authors, strippedTitles } = parseAuthors(input.authors);
  const year = input.year.trim() || 't.t.';
  const rawTitle = input.title.trim() || 'Judul Karya Ilmiah';
  const sentenceTitle = toSentenceCase(rawTitle);
  const titleCaseTitle = toTitleCase(rawTitle);
  const container = input.publisherOrContainer.trim() || 'Nama Penerbit atau Jurnal';
  const city = input.city.trim() || 'Jakarta';
  const volume = input.volume.trim();
  const issue = input.issue.trim();
  const pages = input.pages.trim();
  const url = normalizeUrlOrDoi(input.urlOrDoi);
  const accessDate = input.accessDate.trim() || '12 Oktober 2024';

  const primaryLast = authors[0].last;
  const sortKey = `${primaryLast.toLowerCase()} ${year}`;

  // 1. APA 7
  const apaAuthors = formatApaAuthors(authors);
  const apaSegments: FormattedSegment[] = [];
  let apaInText = `(${primaryLast}, ${year})`;
  if (authors.length === 2) apaInText = `(${authors[0].last} & ${authors[1].last}, ${year})`;
  if (authors.length >= 3) apaInText = `(${primaryLast} dkk., ${year})`;

  if (input.sourceType === 'book') {
    apaSegments.push({ text: `${apaAuthors} (${year}). ` });
    apaSegments.push({ text: ensurePeriod(sentenceTitle), italic: true });
    apaSegments.push({ text: ` ${ensurePeriod(container)}` });
    if (url) apaSegments.push({ text: ` ${url}` });
  } else if (input.sourceType === 'journal') {
    apaSegments.push({ text: `${apaAuthors} (${year}). ${ensurePeriod(sentenceTitle)} ` });
    apaSegments.push({ text: container, italic: true });
    if (volume) {
      apaSegments.push({ text: `, ` });
      apaSegments.push({ text: volume, italic: true });
      if (issue) apaSegments.push({ text: `(${issue})` });
    }
    if (pages) apaSegments.push({ text: `, ${pages}` });
    apaSegments.push({ text: '.' });
    if (url) apaSegments.push({ text: ` ${url}` });
  } else if (input.sourceType === 'website') {
    apaSegments.push({ text: `${apaAuthors} (${year}). ` });
    apaSegments.push({ text: ensurePeriod(sentenceTitle), italic: true });
    apaSegments.push({ text: ` ${ensurePeriod(container)}` });
    if (url) apaSegments.push({ text: ` ${url}` });
  } else {
    // thesis / karya ilmiah
    apaSegments.push({ text: `${apaAuthors} (${year}). ` });
    apaSegments.push({ text: sentenceTitle, italic: true });
    apaSegments.push({ text: ` [Karya tulis ilmiah, ${container}].` });
    if (url) apaSegments.push({ text: ` ${url}` });
  }

  // 2. MLA 9
  const mlaAuthors = formatMlaOrChicagoAuthors(authors);
  const mlaSegments: FormattedSegment[] = [];
  const firstPage = pages ? pages.split(/[-–]/)[0].trim() : '';
  let mlaInText = firstPage ? `(${primaryLast} ${firstPage})` : `(${primaryLast})`;
  if (authors.length === 2) {
    mlaInText = firstPage
      ? `(${authors[0].last} dan ${authors[1].last} ${firstPage})`
      : `(${authors[0].last} dan ${authors[1].last})`;
  } else if (authors.length >= 3) {
    mlaInText = firstPage ? `(${primaryLast} dkk. ${firstPage})` : `(${primaryLast} dkk.)`;
  }

  if (input.sourceType === 'book') {
    mlaSegments.push({ text: `${ensurePeriod(mlaAuthors)} ` });
    mlaSegments.push({ text: ensurePeriod(titleCaseTitle), italic: true });
    mlaSegments.push({ text: ` ${container}, ${year}.` });
  } else if (input.sourceType === 'journal') {
    mlaSegments.push({ text: `${ensurePeriod(mlaAuthors)} "${ensurePeriod(titleCaseTitle)}" ` });
    mlaSegments.push({ text: container, italic: true });
    const parts: string[] = [];
    if (volume) parts.push(`vol. ${volume}`);
    if (issue) parts.push(`no. ${issue}`);
    parts.push(year);
    if (pages) parts.push(`hlm. ${pages}`);
    if (url) parts.push(url);
    mlaSegments.push({ text: `, ${parts.join(', ')}.` });
  } else if (input.sourceType === 'website') {
    mlaSegments.push({ text: `${ensurePeriod(mlaAuthors)} "${ensurePeriod(titleCaseTitle)}" ` });
    mlaSegments.push({ text: container, italic: true });
    mlaSegments.push({
      text: `, ${year}${url ? `, ${url}` : ''}. Diakses ${accessDate}.`,
    });
  } else {
    mlaSegments.push({ text: `${ensurePeriod(mlaAuthors)} ` });
    mlaSegments.push({ text: ensurePeriod(titleCaseTitle), italic: true });
    mlaSegments.push({ text: ` ${year}. ${container}, Karya Ilmiah.` });
  }

  // 3. Chicago 17 (Author-Date)
  const chiAuthors = formatMlaOrChicagoAuthors(authors);
  const chiSegments: FormattedSegment[] = [];
  let chiInText = firstPage ? `(${primaryLast} ${year}, ${firstPage})` : `(${primaryLast} ${year})`;
  if (authors.length === 2) {
    chiInText = firstPage
      ? `(${authors[0].last} dan ${authors[1].last} ${year}, ${firstPage})`
      : `(${authors[0].last} dan ${authors[1].last} ${year})`;
  } else if (authors.length >= 3) {
    chiInText = firstPage
      ? `(${primaryLast} dkk. ${year}, ${firstPage})`
      : `(${primaryLast} dkk. ${year})`;
  }

  if (input.sourceType === 'book') {
    chiSegments.push({ text: `${ensurePeriod(chiAuthors)} ${year}. ` });
    chiSegments.push({ text: ensurePeriod(titleCaseTitle), italic: true });
    chiSegments.push({ text: ` ${city}: ${container}.` });
  } else if (input.sourceType === 'journal') {
    chiSegments.push({ text: `${ensurePeriod(chiAuthors)} ${year}. "${ensurePeriod(titleCaseTitle)}" ` });
    chiSegments.push({ text: container, italic: true });
    const volIssue = volume ? ` ${volume}${issue ? ` (${issue})` : ''}` : '';
    const pg = pages ? `: ${pages}` : '';
    chiSegments.push({ text: `${volIssue}${pg}.${url ? ` ${url}.` : ''}` });
  } else if (input.sourceType === 'website') {
    chiSegments.push({
      text: `${ensurePeriod(chiAuthors)} ${year}. "${ensurePeriod(titleCaseTitle)}" ${container}. Diakses ${accessDate}.${url ? ` ${url}.` : ''}`,
    });
  } else {
    chiSegments.push({ text: `${ensurePeriod(chiAuthors)} ${year}. "${ensurePeriod(titleCaseTitle)}" Karya Ilmiah, ${container}.` });
  }

  // 4. Vancouver (Numeric, NO italics)
  const vanAuthors = formatVancouverAuthors(authors);
  const vanSegments: FormattedSegment[] = [];
  const vanInText = `(${indexNumber})`;

  if (input.sourceType === 'book') {
    vanSegments.push({
      text: `${indexNumber}. ${ensurePeriod(vanAuthors)} ${ensurePeriod(sentenceTitle)} ${city}: ${container}; ${year}.`,
    });
  } else if (input.sourceType === 'journal') {
    const volIssue = volume ? `${volume}${issue ? `(${issue})` : ''}` : '';
    const pg = pages ? `:${pages}` : '';
    const detail = [year, volIssue ? `;${volIssue}${pg}` : pg].join('');
    vanSegments.push({
      text: `${indexNumber}. ${ensurePeriod(vanAuthors)} ${ensurePeriod(sentenceTitle)} ${container}. ${detail}.${url ? ` Tersedia dari: ${url}` : ''}`,
    });
  } else if (input.sourceType === 'website') {
    vanSegments.push({
      text: `${indexNumber}. ${ensurePeriod(vanAuthors)} ${sentenceTitle} [Internet]. ${city}: ${container}; ${year} [dikutip ${accessDate}].${url ? ` Tersedia dari: ${url}` : ''}`,
    });
  } else {
    vanSegments.push({
      text: `${indexNumber}. ${ensurePeriod(vanAuthors)} ${sentenceTitle} [karya ilmiah]. ${city}: ${container}; ${year}.`,
    });
  }

  // 5. IEEE (Bracket Numeric)
  const ieeeAuthors = formatIeeeAuthors(authors);
  const ieeeSegments: FormattedSegment[] = [];
  const ieeeInText = `[${indexNumber}]`;

  if (input.sourceType === 'book') {
    ieeeSegments.push({ text: `[${indexNumber}] ${ieeeAuthors}, ` });
    ieeeSegments.push({ text: ensurePeriod(titleCaseTitle), italic: true });
    ieeeSegments.push({ text: ` ${city}: ${container}, ${year}.` });
  } else if (input.sourceType === 'journal') {
    ieeeSegments.push({ text: `[${indexNumber}] ${ieeeAuthors}, "${sentenceTitle}," ` });
    ieeeSegments.push({ text: container, italic: true });
    const parts: string[] = [];
    if (volume) parts.push(`vol. ${volume}`);
    if (issue) parts.push(`no. ${issue}`);
    if (pages) parts.push(`hlm. ${pages}`);
    parts.push(year);
    ieeeSegments.push({ text: `, ${parts.join(', ')}.${url ? ` doi/url: ${url}.` : ''}` });
  } else if (input.sourceType === 'website') {
    ieeeSegments.push({
      text: `[${indexNumber}] ${ieeeAuthors}, "${sentenceTitle}," ${container}, ${year}. [Daring].${url ? ` Tersedia: ${url}.` : ''}`,
    });
  } else {
    ieeeSegments.push({
      text: `[${indexNumber}] ${ieeeAuthors}, "${sentenceTitle}," Karya Ilmiah, ${container}, ${city}, ${year}.`,
    });
  }

  const toPlain = (segs: FormattedSegment[]) => segs.map((s) => s.text).join('');

  return {
    apa7: {
      style: 'apa7',
      segments: apaSegments,
      plainText: toPlain(apaSegments),
      inText: apaInText,
      sortKey,
      strippedTitles,
    },
    mla9: {
      style: 'mla9',
      segments: mlaSegments,
      plainText: toPlain(mlaSegments),
      inText: mlaInText,
      sortKey,
      strippedTitles,
    },
    chicago: {
      style: 'chicago',
      segments: chiSegments,
      plainText: toPlain(chiSegments),
      inText: chiInText,
      sortKey,
      strippedTitles,
    },
    vancouver: {
      style: 'vancouver',
      segments: vanSegments,
      plainText: toPlain(vanSegments),
      inText: vanInText,
      sortKey,
      strippedTitles,
    },
    ieee: {
      style: 'ieee',
      segments: ieeeSegments,
      plainText: toPlain(ieeeSegments),
      inText: ieeeInText,
      sortKey,
      strippedTitles,
    },
  };
}
