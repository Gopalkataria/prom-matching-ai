import type { UserProfile } from './types';

export const pseudonames = {
  adjectives: ['Sparkly', 'Dreamy', 'Clever', 'Witty', 'Cosmic', 'Sunny', 'Gentle', 'Brave', 'Playful'],
  nouns: ['Starlight', 'Whisper', 'Fox', 'Blossom', 'River', 'Comet', 'Panda', 'Cloud', 'Rhythm'],
};

export const generatePseudoname = () => {
  const adj = pseudonames.adjectives[Math.floor(Math.random() * pseudonames.adjectives.length)];
  const noun = pseudonames.nouns[Math.floor(Math.random() * pseudonames.nouns.length)];
  return `${adj}${noun}${Math.floor(Math.random() * 100)}`;
}

export const mockUsers: UserProfile[] = [
  {
    id: 'user_1',
    pseudoname: 'CosmicStarlight',
    name: 'Alex',
    about: 'Lover of sci-fi novels, stargazing, and quiet nights in. I spend my weekends exploring new hiking trails and trying to find the best ramen in town. My cat, Orion, is my best friend.',
    genderPreference: 'Everyone',
  },
  {
    id: 'user_2',
    pseudoname: 'DreamyBlossom',
    name: 'Bella',
    about: 'Art student who finds beauty in everything. I love visiting museums, painting with watercolors, and tending to my small balcony garden. Looking for someone to share creative energy with.',
    genderPreference: 'Men',
  },
  {
    id: 'user_3',
    pseudoname: 'CleverFox',
    name: 'Charlie',
    about: 'Software engineer by day, board game enthusiast by night. I thrive on strategy, logic puzzles, and a good debate. My humor is a bit sarcastic, but it\'s all in good fun. Let\'s play Catan?',
    genderPreference: 'Women',
  },
  {
    id: 'user_4',
    pseudoname: 'SunnyRiver',
    name: 'Dana',
    about: 'An eternal optimist and dog lover. My golden retriever, Leo, and I are always looking for new adventures, whether it\'s a trip to the beach or finding a new park. I enjoy live music and outdoor concerts.',
    genderPreference: 'Everyone',
  },
  {
    id: 'user_5',
    pseudoname: 'WittyWhisper',
    name: 'Eli',
    about: 'I\'m a barista who makes latte art and tells bad jokes. I\'m passionate about poetry, vintage films, and rainy days. Searching for a fellow old soul to explore cozy cafes with.',
    genderPreference: 'Women',
  },
    {
    id: 'user_6',
    pseudoname: 'BravePanda',
    name: 'Fiona',
    about: 'I am a thrill-seeker who loves rock climbing, spontaneous road trips, and trying exotic foods. I value honesty and courage. Looking for a partner in crime for my next adventure.',
    genderPreference: 'Men',
  },
];
