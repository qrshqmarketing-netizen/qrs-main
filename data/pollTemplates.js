// Ready-made polls for the dashboard's "New poll" page (owner, December 14 2026: polls to learn which topics, content and articles visitors
// want). Picking one fills the form; nothing is saved until the team presses Save.
export const POLL_TEMPLATES = [
  {
    key: 'topic',
    name: 'Next article topic',
    poll: {
      question: 'What should we write about next?',
      description: 'Pick the roofing topic you’d most like a clear answer on.',
      options: ['Finding and fixing roof leaks', 'Repair or replace?', 'What a new roof costs and how to pay for it', 'Insurance claims', 'Tile, shingle or flat roofs', 'Keeping a roof in good shape'],
      multiple: false,
      allow_other: true,
      placement: 'articles',
    },
  },
  {
    key: 'helpful',
    name: 'Was this article helpful?',
    poll: {
      question: 'Was this article helpful?',
      description: '',
      options: ['Yes, it answered my question', 'Partly, I still have questions', 'Not really'],
      multiple: false,
      allow_other: true,
      placement: 'articles',
    },
  },
  {
    key: 'content',
    name: 'Content people want',
    poll: {
      question: 'What would help you most on our site?',
      description: 'Choose all that apply.',
      options: ['Photos of finished roofs', 'Step-by-step guides', 'Checklists I can print', 'Short videos', 'Comparisons of roof types'],
      multiple: true,
      allow_other: true,
      placement: 'site',
    },
  },
];
