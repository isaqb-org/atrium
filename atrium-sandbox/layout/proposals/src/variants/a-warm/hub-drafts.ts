// Draft texts for the overview pages (Review F15 to F17, html[data-hub="draft"]). Each overview says in a few
// sentences what the section is for, and each entry says when to go there ("Go here if …").
// DRAFT: written for review, from facts on today's site only. Not checked by iSAQB yet.
export interface HubDraft {
  intro: string;
  /** a few facts, so that the overview says something on its own (F17) */
  brief?: { term: string; text: string }[];
  /** by the route of a sub-page */
  entries: Record<string, string>;
}

export const HUB_DRAFTS: Record<string, HubDraft> = {
  '/about/': {
    intro: 'iSAQB, the International Software Architecture Qualification Board, is an association of experts from industry, consulting, education and academia. It defines the Certified Professional for Software Architecture (CPSA): its curricula, and the rules for its trainings and exams. iSAQB itself does not train or examine.',
    brief: [
      { term: 'Curricula', text: 'Written and maintained by the iSAQB working groups.' },
      { term: 'Trainings', text: 'Run by accredited training providers.' },
      { term: 'Exams', text: 'Held by independent certification bodies.' },
    ],
    entries: {
      '/about/association/': 'Go here to learn who is behind iSAQB, what the association wants and who its members are.',
      '/about/working-groups/': 'Go here to see who writes the CPSA curricula and exams, and which working group does what.',
      '/about/community/': 'Go here if you hold a CPSA certificate and want to meet other architects, at meetups or online.',
      '/about/code-of-conduct/': 'Go here to read how everyone in the iSAQB community is expected to treat each other.',
    },
  },
  '/certifications/': {
    intro: 'The Certified Professional for Software Architecture (CPSA) comes in levels that build on each other: first the Foundation Level, then the Advanced Level. You learn in a training by an accredited provider, and you take the exam with an independent certification body.',
    entries: {
      '/certifications/cpsa-certifications/': 'Start here if you are new: what each level covers, whom it is for, and how the levels build on each other.',
      '/certifications/cpsa-exams/': 'Go here when your training is done and you want to know how the exam works.',
      '/certifications/certification-bodies/': 'Go here to find an independent body that holds the exam.',
    },
  },
  '/certifications/cpsa-certifications/': {
    intro: 'Most people start with the Foundation Level. With its certificate, you continue in the Advanced Level, one module at a time, until you have the credit points for its exam.',
    entries: {
      '/certifications/cpsa-certifications/cpsa-foundation-level/': 'Start here: the fundamentals of software architecture, in one training and one exam.',
      '/certifications/cpsa-certifications/advanced-level/': 'Go here once you hold the Foundation Level certificate: how credit points and the final exam work.',
      '/certifications/cpsa-certifications/cpsa-advanced-level/': 'Go here to choose your modules: every module with its curriculum and its credit points.',
    },
  },
  '/certifications/cpsa-exams/': {
    intro: 'The CPSA exams are held by independent certification bodies, not by iSAQB and not by the training providers.',
    entries: {
      '/certifications/cpsa-exams/foundation-level-exam/': 'Go here if you want to take the Foundation Level exam: its form and how to register.',
      '/certifications/cpsa-exams/advanced-level-exam/': 'Go here when your credit points are complete and you want to know how the Advanced Level exam works.',
    },
  },
  '/trainings/': {
    intro: 'Every CPSA training is run by a training provider and trainers that iSAQB has accredited. Dates, places, languages and formats differ from provider to provider.',
    entries: {
      '/trainings/find-a-training/': 'Go here if you know what you want to learn: the next dates, by level, module, language, place and format.',
      '/trainings/accredited-training-providers/': 'Go here if you would rather choose the provider first: all accredited providers and what they offer.',
    },
  },
  '/partners/': {
    intro: 'Together with its partners, iSAQB forms an international network for the education of software architects. Training providers run the CPSA trainings. Universities and colleges join as academic partners.',
    entries: {
      '/partners/become-a-training-provider/': 'Go here if your company wants to offer CPSA trainings: the requirements and the way to accreditation.',
      '/partners/academic-partners/': 'Go here to see which universities and colleges are academic partners of iSAQB.',
      '/partners/become-an-academic-partner/': 'Go here if you teach at a university or college and want to become an academic partner.',
    },
  },
  '/service/': {
    intro: 'Everything around the CPSA that is not a training: news from iSAQB, documents to download, reading lists, the glossary and answers to common questions.',
    entries: {
      '/service/contact/': 'Go here to reach iSAQB with a question, a request or feedback.',
      '/news/': 'Go here for announcements from iSAQB.',
      '/service/newsletter/': 'Go here to get the news by e-mail.',
      '/service/downloads/': 'Go here for documents to download.',
      '/certifications/recommended-literature/': 'Go here for the books recommended for the CPSA.',
      '/service/cpsa-glossary/': 'Go here when a term in a curriculum is unclear: the glossary defines it.',
      '/faq/': 'Go here for short answers to the questions people ask most.',
    },
  },
};
