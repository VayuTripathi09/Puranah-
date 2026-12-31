import type { Story } from '@/types/models';

export const STORIES: Story[] = [
  {
    id: 'samudra-manthan',
    title: 'Samudra Manthan',
    sanskritTitle: 'समुद्रमन्थनम्',
    sourceScriptureId: 'bhagavata-purana',
    sourceLabel: 'Bhagavata & Vishnu Purana',
    ageGroup: 'All Ages',
    durationMinutes: 6,
    summary:
      'When the cosmic ocean is churned for the nectar of immortality, Halahala poison rises first — teaching courage, teamwork, and selfless protection before every great blessing.',
    coverStart: '#1D4E89',
    coverEnd: '#32111D',
    accentColor: '#1BA9A0',
    featured: true,
    quizQuestionIds: ['q-samudra-1'],
    scenes: [
      {
        id: 'sm-1',
        sceneNumber: 1,
        title: 'The Great Collaboration',
        narration:
          'To restore balance across the realms, Devas and Asuras agreed to work together. Mount Mandara became the churning rod, and the great serpent Vasuki became the sacred rope. Even rivals discovered that vast wonders require patience and shared effort.',
        sanskritQuote: 'सङ्गच्छध्वं संवदध्वम्',
        quoteMeaning: 'Move together, speak in harmony. (Rigveda 10.191)',
        backdropStart: '#14274E',
        backdropEnd: '#32111D',
        accentColor: '#D5A441',
        characterIds: ['vishnu'],
        reflectionPrompt: 'Why do meaningful goals often ask us to cooperate even with people different from us?',
      },
      {
        id: 'sm-2',
        sceneNumber: 2,
        title: 'Kurma — The Steady Foundation',
        narration:
          'Soon the heavy mountain began sinking into the ocean bed. Vishnu manifested as Kurma, the giant tortoise, gliding effortlessly beneath Mandara to carry its immense weight. Calm steadiness kept the entire venture alive.',
        backdropStart: '#0E7C66',
        backdropEnd: '#1D0810',
        accentColor: '#E5C77D',
        characterIds: ['vishnu'],
        choices: [
          {
            label: 'Focus on quiet stability',
            insight: 'Just like Kurma, steady unseen effort supports every visible triumph.',
          },
          {
            label: 'Seek urgent speed',
            insight: 'Without a grounded foundation, rushing causes the whole mountain to sink!',
          },
        ],
      },
      {
        id: 'sm-3',
        sceneNumber: 3,
        title: 'Compassion Before Nectar',
        narration:
          'Before any treasure emerged, a fiery poison called Halahala spread across the cosmos. All fled in fear — until Shiva stepped forward and held the poison in His throat out of pure compassion, turning it radiant blue as Neelakantha.',
        sanskritQuote: 'ॐ नमः शिवाय',
        quoteMeaning: 'Salutation to the Auspicious One who transforms adversity.',
        backdropStart: '#3E2759',
        backdropEnd: '#1B0A16',
        accentColor: '#1BA9A0',
        characterIds: ['shiva'],
        reflectionPrompt: 'In life, challenges often appear before breakthroughs. Who stands steady to protect others?',
      },
      {
        id: 'sm-4',
        sceneNumber: 4,
        title: 'The Fourteen Treasures',
        narration:
          'Out of patience and sacrifice rose the radiant moon, Kamadhenu, Parijata, Lakshmi, and Dhanvantari carrying the golden vessel of Amrita. The ocean revealed its greatest gifts only after the churners weathered the storm together.',
        backdropStart: '#A83216',
        backdropEnd: '#32111D',
        accentColor: '#F28C28',
        characterIds: ['vishnu', 'shiva'],
      },
    ],
  },
  {
    id: 'arjun-awakening',
    title: 'Dawn at Kurukshetra',
    sanskritTitle: 'कुरुक्षेत्रे प्रबोधः',
    sourceScriptureId: 'bhagavad-gita',
    sourceLabel: 'Bhagavad Gita — Ch. 2',
    ageGroup: 'Students & Families',
    durationMinutes: 5,
    summary:
      'In the midst of overwhelming doubt, Arjuna lowers his bow — and receives a timeless conversation on clarity, inner strength, and doing your best without fear.',
    coverStart: '#A83216',
    coverEnd: '#32111D',
    accentColor: '#D5A441',
    featured: true,
    quizQuestionIds: ['q-gita-1'],
    scenes: [
      {
        id: 'ak-1',
        sceneNumber: 1,
        title: 'The Moment of Doubt',
        narration:
          'Two armies stand beneath the golden morning sky. Arjuna, the finest archer of his age, feels his courage tremble. Instead of pretending to be invincible, he honestly admits his confusion and asks Krishna for wisdom.',
        backdropStart: '#6B1C14',
        backdropEnd: '#240B14',
        accentColor: '#F28C28',
        characterIds: ['arjuna', 'krishna'],
      },
      {
        id: 'ak-2',
        sceneNumber: 2,
        title: 'The Gentle Smile of the Charioteer',
        narration:
          'Krishna reminds Arjuna that anxiety lives in obsessing over tomorrow’s results. True mastery lives in dedicating complete focus to today’s righteous action.',
        sanskritQuote: 'कर्मण्येवाधिकारस्ते मा फलेषु कदाचन',
        quoteMeaning: 'Focus deeply on your action, not on anxiety over outcomes.',
        backdropStart: '#32111D',
        backdropEnd: '#14274E',
        accentColor: '#D5A441',
        characterIds: ['krishna', 'arjuna'],
        choices: [
          {
            label: 'Worry about winning or losing',
            insight: 'Anxiety drains energy and clouds clarity before you even begin.',
          },
          {
            label: 'Give 100% with a calm heart',
            insight: 'That is Karma Yoga — excellence without burnout or fear.',
          },
        ],
      },
      {
        id: 'ak-3',
        sceneNumber: 3,
        title: 'Steady Wisdom Awakens',
        narration:
          'With clarity restored, Arjuna rises not in anger, but in grounded responsibility. The Gita remains a personal companion for exams, tough decisions, leadership, and inner peace.',
        backdropStart: '#B88636',
        backdropEnd: '#32111D',
        accentColor: '#FFF1D6',
        characterIds: ['krishna', 'arjuna'],
      },
    ],
  },
  {
    id: 'hanuman-leap',
    title: 'Remembering Your Strength',
    sanskritTitle: 'हनुमतः समुद्रलङ्घनम्',
    sourceScriptureId: 'ramayana',
    sourceLabel: 'Ramayana — Kishkindha & Sundara Kanda',
    ageGroup: 'Young Explorers',
    durationMinutes: 4,
    summary:
      'Standing at the edge of the vast ocean, Hanuman forgets his own greatness until Jambavan gently reminds him — showing how encouragement unlocks hidden courage.',
    coverStart: '#C94524',
    coverEnd: '#44271D',
    accentColor: '#F28C28',
    featured: true,
    quizQuestionIds: ['q-ramayana-1'],
    scenes: [
      {
        id: 'hl-1',
        sceneNumber: 1,
        title: 'At the Ocean’s Edge',
        narration:
          'The Vanara search party gazed across a hundred yojanas of roaring waves. Everyone hesitated, calculating how impossibly far Lanka lay. Quietly in the corner sat Hanuman, unaware of his own boundless potential.',
        backdropStart: '#8E351A',
        backdropEnd: '#260A14',
        accentColor: '#F28C28',
        characterIds: ['hanuman', 'rama'],
      },
      {
        id: 'hl-2',
        sceneNumber: 2,
        title: 'A Friend’s Reminder',
        narration:
          'Elder Jambavan spoke warmly: "Why are you silent, Hanuman? Rise, and remember the radiance within you!" With humility and devotion to Sri Rama, Hanuman expanded in joy and prepared for the leap.',
        backdropStart: '#F28C28',
        backdropEnd: '#4A1D12',
        accentColor: '#FFF1D6',
        characterIds: ['hanuman'],
        reflectionPrompt: 'Whose kind words helped you believe in yourself when something looked impossible?',
      },
      {
        id: 'hl-3',
        sceneNumber: 3,
        title: 'Grace Over Obstacles',
        narration:
          'Soaring above the sea, Hanuman stayed focused, clever, and humble — politely pausing at Mount Mainaka, outwitting Surasa through wit rather than pride, and carrying hope safely to Mata Sita.',
        backdropStart: '#1D4E89',
        backdropEnd: '#32111D',
        accentColor: '#E5C77D',
        characterIds: ['hanuman', 'rama'],
      },
    ],
  },
  {
    id: 'prahlada-devotion',
    title: 'The Fearless Heart of Prahlada',
    sanskritTitle: 'प्रह्लादचरितम्',
    sourceScriptureId: 'vishnu-purana',
    sourceLabel: 'Vishnu & Bhagavata Purana',
    ageGroup: 'Young Explorers',
    durationMinutes: 4,
    summary:
      'Young Prahlada teaches that kindness, honesty, and trust in truth outshine fear and pride — even when the whole palace disagrees.',
    coverStart: '#521E2F',
    coverEnd: '#1D0810',
    accentColor: '#E5C77D',
    featured: false,
    quizQuestionIds: ['q-purana-1'],
    scenes: [
      {
        id: 'pd-1',
        sceneNumber: 1,
        title: 'A Different Lesson',
        narration:
          'While courtiers celebrated conquest and ego, young Prahlada quietly saw the Divine in every living creature. "True strength," he said, "is compassion that refuses to hate."',
        backdropStart: '#521E2F',
        backdropEnd: '#240B14',
        accentColor: '#D5A441',
        characterIds: ['prahlada', 'vishnu'],
      },
      {
        id: 'pd-2',
        sceneNumber: 2,
        title: 'Everywhere, Even in This Pillar',
        narration:
          'Challenged by his furious father, Prahlada replied calmly: "If the Divine is present anywhere, He is present everywhere — even inside this stone pillar." Out of light and wonder, Narasimha appeared to protect the innocent and restore peace.',
        backdropStart: '#A83216',
        backdropEnd: '#1D0810',
        accentColor: '#F28C28',
        characterIds: ['prahlada', 'vishnu'],
      },
    ],
  },
];

export function getStoryById(id: string): Story | undefined {
  return STORIES.find((s) => s.id === id);
}
