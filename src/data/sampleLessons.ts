import type { Lesson } from '../types/lesson'

/** Demo lessons ship with the app. Teachers can add their own in Teacher mode. */
export const sampleLessons: Lesson[] = [
  {
    id: 'cafe-order',
    title: 'Ordering at a Café',
    description:
      'A short dialogue for everyday English. Tap any word for meaning, and read the grammar tip for each line.',
    level: 'A2',
    videoUrl:
      'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
    durationLabel: '~1 min demo',
    vocabulary: [
      {
        word: 'latte',
        meaning: 'A coffee drink made with espresso and steamed milk.',
        example: 'I usually order a latte in the morning.',
      },
      {
        word: 'takeaway',
        meaning: 'Food or drink you buy to take with you (US: to go).',
        example: 'Can I get this as takeaway, please?',
      },
      {
        word: 'recommend',
        meaning: 'To suggest something as a good choice.',
        example: 'What would you recommend?',
      },
      {
        word: 'oat milk',
        meaning: 'Milk made from oats; a dairy-free option.',
        example: 'Could I have oat milk instead?',
      },
      {
        word: 'receipt',
        meaning: 'A paper or digital proof of what you paid.',
        example: 'Do you need a receipt?',
      },
    ],
    segments: [
      {
        id: 's1',
        start: 0,
        end: 4.5,
        text: 'Hi there! What can I get for you today?',
        grammar: {
          title: 'Offering help',
          explanation:
            '"What can I get for you?" is a friendly shop phrase. It means "What would you like to buy?"',
        },
      },
      {
        id: 's2',
        start: 4.5,
        end: 9,
        text: 'Could I have a latte with oat milk, please?',
        grammar: {
          title: 'Polite requests with could',
          explanation:
            'Use "Could I have…?" to ask politely. It sounds softer than "I want…".',
        },
      },
      {
        id: 's3',
        start: 9,
        end: 13.5,
        text: 'Sure. Would you like that for here or takeaway?',
        grammar: {
          title: 'Would you like…?',
          explanation:
            '"Would you like…?" offers a choice. Common in cafés, restaurants, and shops.',
        },
      },
      {
        id: 's4',
        start: 13.5,
        end: 17.5,
        text: 'Takeaway, please. And could you recommend a pastry?',
        grammar: {
          title: 'And + another request',
          explanation:
            'You can add a second polite request with "And could you…?" after your first order.',
        },
      },
      {
        id: 's5',
        start: 17.5,
        end: 22.5,
        text: "I'd recommend the almond croissant. It's fresh this morning.",
        grammar: {
          title: "I'd recommend…",
          explanation:
            '"I\'d" is short for "I would". "I\'d recommend…" is a natural way to give advice.',
        },
      },
      {
        id: 's6',
        start: 22.5,
        end: 27,
        text: "Perfect. I'll take one of those as well.",
        grammar: {
          title: "I'll take…",
          explanation:
            'In shops, "I\'ll take…" means "I want to buy this." It is common and natural.',
        },
      },
      {
        id: 's7',
        start: 27,
        end: 32,
        text: "That's six fifty. Do you need a receipt?",
        grammar: {
          title: 'Talking about prices',
          explanation:
            '"Six fifty" means £6.50 or $6.50. Speakers often drop "pounds" or "dollars" in casual talk.',
        },
      },
      {
        id: 's8',
        start: 32,
        end: 38,
        text: 'Yes, please. Thank you so much!',
        grammar: {
          title: 'Closing politely',
          explanation:
            '"Yes, please" answers a yes/no offer. "Thank you so much" adds extra warmth.',
        },
      },
    ],
  },
  {
    id: 'past-weekend',
    title: 'Talking About Last Weekend',
    description:
      'Practice past simple storytelling. Follow the transcript and check grammar tips as the clip plays.',
    level: 'B1',
    videoUrl:
      'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    durationLabel: '~1 min demo',
    vocabulary: [
      {
        word: 'wander',
        meaning: 'To walk around slowly without a clear plan.',
        example: 'We wandered around the old town.',
      },
      {
        word: 'pouring',
        meaning: 'Raining very heavily.',
        example: 'It was pouring all afternoon.',
      },
      {
        word: 'cosy',
        meaning: 'Warm, comfortable, and pleasant (US spelling: cozy).',
        example: 'We found a cosy café near the station.',
      },
      {
        word: 'ended up',
        meaning: 'Finally did something, often after a change of plan.',
        example: 'We ended up staying home.',
      },
    ],
    segments: [
      {
        id: 'p1',
        start: 0,
        end: 5,
        text: 'So, how was your weekend?',
        grammar: {
          title: 'Past simple question',
          explanation:
            '"How was…?" asks about a finished time. Weekend is treated as a completed period.',
        },
      },
      {
        id: 'p2',
        start: 5,
        end: 11,
        text: 'It was lovely, thanks. I went to the coast with some friends.',
        grammar: {
          title: 'went (irregular past)',
          explanation:
            'The past of "go" is "went", not "goed". Use it for finished trips and visits.',
        },
      },
      {
        id: 'p3',
        start: 11,
        end: 17,
        text: 'We wandered around the harbour and took a lot of photos.',
        grammar: {
          title: 'Past simple for a sequence',
          explanation:
            'Two finished actions can sit side by side: wandered… and took…',
        },
      },
      {
        id: 'p4',
        start: 17,
        end: 23,
        text: "In the afternoon it started pouring, so we ended up in a cosy café.",
        grammar: {
          title: 'so for result',
          explanation:
            '"So" connects a cause and a result: it rained, so we went inside.',
        },
      },
      {
        id: 'p5',
        start: 23,
        end: 29,
        text: 'That sounds perfect. Did you try any local food?',
        grammar: {
          title: 'Did you + base verb',
          explanation:
            'In past simple questions with "did", the main verb stays in the base form: try, not tried.',
        },
      },
      {
        id: 'p6',
        start: 29,
        end: 36,
        text: 'Yes — we shared a seafood platter. I would definitely go again.',
        grammar: {
          title: 'would for preference',
          explanation:
            '"I would… go again" talks about a future choice based on a past experience.',
        },
      },
    ],
  },
]
