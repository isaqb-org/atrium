// The FAQ (atrium FR-023): today's one long page, split into entries. Every entry has a topic and an address of its own.
// The snapshot holds question and answer as plain paragraphs and drops the topics. Topics and addresses are set here:
// where the live topic pages showed an entry on 2026-12-17 they follow it, the rest is a proposal for the editorial team.
import { localRoute } from './routes.mjs';

/** The six topics of today's site. The ids are the live site's, so its links to /faq/<topic>/ find their heading. */
export const FAQ_TOPICS = [
  { id: 'foundation-level', name: 'Foundation Level', icon: 'cert' },
  { id: 'foundation-level-exam', name: 'Foundation Level exam', icon: 'exam' },
  { id: 'advanced-level', name: 'Advanced Level', icon: 'map' },
  { id: 'advanced-level-exam', name: 'Advanced Level exam', icon: 'exam' },
  { id: 'association', name: 'Association', icon: 'people' },
  { id: 'members', name: 'Members', icon: 'group' },
];

/** Entries that today's FAQ does not have. Wording by the product owner, 2026-12-17; it takes the place of the literature page. */
const NEW = {
  'which-books': {
    question: 'Which books should I read?',
    body: 'Most curricula contain extensive reference lists. There you find the specific literature for your topic. An example is the [Foundation Level curriculum](https://public.isaqb.org/curriculum-foundation/).',
  },
};

/** [topic, address, how the question starts], in the order of the page. An entry of NEW has no third value. */
const ENTRIES = [
  ['foundation-level', 'foundation-requirements', 'Which requirements must I fulfil to access Foundation'],
  ['foundation-level', 'foundation-curriculum', 'What does the Foundation Level curriculum'],
  ['foundation-level', 'which-books'],
  ['foundation-level', 'who-offers-foundation-trainings', 'Who may offer and conduct CPSA-Foundation'],
  ['foundation-level', 'training-quality', 'Is the iSAQB responsible for the quality'],
  ['foundation-level', 'cpsa-and-togaf', 'How is CPSA program different'],
  ['foundation-level', 'curriculum-development', 'How is the curriculum at CPSA-Foundation'],
  ['foundation-level-exam', 'foundation-exam', 'How does the certification examination for CPSA-F'],
  ['foundation-level-exam', 'exam-without-training', 'Can I take a CPSA-F exam without'],
  ['foundation-level-exam', 'find-a-certification-body', 'How can I find a certification body'],
  ['foundation-level-exam', 'repeat-the-exam', 'I failed the CPSA-Foundation'],
  ['foundation-level-exam', 'certificate-validity', 'How long is a successfully completed'],
  ['foundation-level-exam', 'lost-certificate', 'I have lost my certificate'],
  ['foundation-level-exam', 'exam-for-non-native-speakers', 'Are there different examination conditions for non-native'],
  ['foundation-level-exam', 'exam-for-visually-impaired', 'Are there different examination conditions for the visually'],
  ['advanced-level', 'advanced-without-foundation', 'Is it possible to attend Advanced Level'],
  ['advanced-level', 'advanced-curriculum', 'What does the Advanced Level curriculum'],
  ['advanced-level', 'who-offers-advanced-trainings', 'Who may offer and conduct CPSA-Advanced'],
  ['advanced-level', 'proof-of-credit-points', 'How do I receive proof of credit points'],
  ['advanced-level', 'credit-points-expiry', 'Do credit points earned from attended'],
  ['advanced-level', 'credit-points-changes', 'What should I consider regarding credit points'],
  ['advanced-level', 'credit-points-online-trainings', 'Are credit points awarded for participation in online'],
  ['advanced-level', 'cancelled-trainings', 'Are participation certificates for Advanced Level'],
  ['advanced-level-exam', 'advanced-requirements', 'Which requirements must I fulfill to access Advanced'],
  ['advanced-level-exam', 'exam-fees', 'How much does the Advanced Level exam cost'],
  ['advanced-level-exam', 'students-and-the-advanced-exam', 'I’m a student'],
  ['advanced-level-exam', 'system-types', 'What is the difference between the three system types'],
  ['advanced-level-exam', 'plagiarism-check', 'Will the assignment for the Advanced Level exam'],
  ['association', 'who-is-behind-isaqb', 'Who are the people behind'],
  ['association', 'certification-body-or-training-provider', 'What is the difference between a certification body'],
  ['association', 'title-software-architect', 'May I call myself'],
  ['members', 'types-of-membership', 'Which different types of membership'],
  ['members', 'become-a-member', 'How can you become a member'],
  ['members', 'sponsoring-membership', 'Why become a financially supporting'],
];

const plain = (s) => s.replace(/­/g, '').replace(/[‐‑]/g, '-').replace(/\s+/g, ' ').trim();

/** Splits the Markdown of the live FAQ page. A question is a paragraph of one line without markup that ends in "?". */
export function parseFaq(source) {
  const blocks = source.replace(/^---[\s\S]*?\n---\n/, '').split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
  const found = [];
  for (const b of blocks) {
    if (/^[^\n*[#>-][^\n]*\?$/.test(b)) found.push({ question: plain(b), body: [] });
    else if (/^\[All FAQs\]/.test(b)) continue; // the topic links above and below the list
    else found.at(-1)?.body.push(b);
  }
  const out = ENTRIES.map(([topic, id, start], order) => {
    if (NEW[id]) return { id, topic, order, ...NEW[id] };
    const hit = found.filter((f) => f.question.startsWith(start));
    if (hit.length !== 1) throw new Error(`FAQ: ${hit.length} questions start with "${start}"`);
    // links into the site get a placeholder, because an answer stands on two pages and in two proposals (faqHtml in site.ts)
    const body = hit[0].body.join('\n\n').replace(/­/g, '').replace(/\]\((https?:\/\/[^)\s]+)/g, (m, url) => {
      const to = localRoute(url);
      return to ? `](route:${to}` : m;
    });
    return { id, topic, order, question: hit[0].question, body };
  });
  const lost = found.filter((f) => !out.some((e) => e.question === f.question));
  if (lost.length) throw new Error(`FAQ: no topic for ${lost.map((f) => `"${f.question}"`).join(', ')}`);
  return out;
}
