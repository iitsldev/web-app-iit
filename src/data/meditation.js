// Practice guide shown on /meditation.
// Compiled from the Visuddhimagga (Vism, chapter.paragraph of Ñāṇamoli's translation),
// its Ṭīkā (Vism-ṭ), the Paṭisambhidāmagga (Paṭis, PTS volume and page) and the
// institute's Samatha and Vipassanā coursebooks. `ref` always names the source of the
// item it sits on, so keep the two together when editing.

export const SAMATHA_PLAYLIST_ID = 'PLDkufrwzs8aUn-nwvOXn9gtDiBwEhBTGm';

export const NAV = [
  { id: 'begin', label: 'Begin' },
  { id: 'calm', label: 'Calm first' },
  { id: 'insight', label: 'Insight directly' },
  { id: 'stages', label: 'Shared path' },
  { id: 'difficulties', label: 'Difficulties' },
  { id: 'learn', label: 'Videos & sources' },
];

/* ------------------------------------------------------------------ Begin */

// The two vehicles. Each has its own section on the page; `steps` are the links shown at its top.
export const paths = {
  calm: {
    title: 'Calm first',
    pali: 'samatha-vipassanā-yānika',
    aim: 'Build strong concentration on one subject. Then come out of it and examine that same mind with insight.',
    start: 'One calm subject, such as the breath or goodwill',
    concentration: 'Access or absorption (jhāna)',
    image: 'Like crossing a river on a raft',
    cta: 'Follow the calm-first way',
    lead: 'You make the mind quiet and strong before you begin insight. The concentration you reach becomes the support for insight, and the first thing you examine.',
    ref: 'Vism XVIII.3–4; Vism-ṭ; Paṭis II 92–93',
    steps: [
      { id: 'choose', label: 'Choose a subject' },
      { id: 'practise', label: 'Practise it' },
      { id: 'deepen', label: 'Deepen the calm' },
      { id: 'turn', label: 'Turn to insight' },
    ],
  },
  insight: {
    title: 'Insight directly',
    pali: 'suddha-vipassanā-yānika',
    aim: 'Begin with body and mind as they occur. Concentration grows from moment to moment while you look.',
    start: 'The four elements in your own body',
    concentration: 'Momentary concentration, sustained without a gap',
    image: 'Like swimming across with your own arms',
    cta: 'Follow the insight way',
    lead: 'You do not develop access or jhāna beforehand. You discern matter, then mind, and the mind becomes steady through that work. It asks for more effort at the start.',
    ref: 'Vism XVIII.5–8; Vism-ṭ; Vipassanā coursebook, Lesson 4',
    steps: [
      { id: 'ground', label: 'Know what to look for' },
      { id: 'look', label: 'Practise it' },
      { id: 'steady', label: 'Let concentration grow' },
    ],
  },
};

// The seven purifications side by side. `both` marks a stage that is the same for the two ways.
export const routes = [
  { n: 1, stage: 'Virtue', both: 'The same training rules, sense restraint and honest living' },
  { n: 2, stage: 'Mind', calm: 'Access or absorption on a calm subject', insight: 'Momentary concentration on mind and matter, until the hindrances stay quiet' },
  { n: 3, stage: 'View', calm: 'Usually mind first: the jhāna factors, then the matter that supports them', insight: 'Matter first: the four elements, then the mind that knows them' },
  { n: 4, stage: 'Overcoming doubt', both: 'Find the conditions of mind and matter' },
  { n: 5, stage: 'What is and is not the path', both: 'See the three characteristics, and do not stop at lights or rapture' },
  { n: 6, stage: 'The way', both: 'The insight knowledges ripen, from rise and fall to conformity' },
  { n: 7, stage: 'Knowledge and vision', both: 'The four noble paths' },
];
export const routesRef = 'Vism XVIII–XXII; Vism-ṭ; Vipassanā coursebook, Lesson 4';

export const differences = [
  ['Concentration at the start', 'Strong, because access or jhāna supports it', 'Weak at first. It gains strength as insight is developed'],
  ['A sign to wait for', 'Yes, with 22 of the 40 subjects', 'No. The objects are real states, and they keep changing'],
  ['An easy mistake', 'Taking defilements that are only held down for defilements that have ended', 'Leaving matter for mind too early, before matter is quite clear'],
  ['The path, when it arises', 'May have the factors of the jhāna used as its basis', 'Has the factors of the first jhāna'],
  ['Attainment of cessation', 'Open to non-returners and arahants who have all eight attainments', 'Not available'],
];
export const differencesRef = 'Vism III.104–107; XVIII.23; XX.110; XXI.112–113; XXIII.18; coursebook, Lesson 4';

export const whichWay = [
  {
    title: 'Calm first may suit you if',
    items: ['The mind settles easily on one thing.', 'You have time, quiet and a teacher for concentration practice.', 'Strong hindrances keep breaking into your practice.'],
  },
  {
    title: 'Insight directly may suit you if',
    items: ['Staying with one subject brings little calm, but watching what changes keeps you interested.', 'You have studied mind and matter well enough to recognise them.', 'You can keep up steady effort without waiting for a pleasant calm.'],
  },
];
export const whichWayNote =
  'These points are practical advice, not a test from the texts. Decide with your teacher.';
export const crossingNote =
  'You are not locked in. The Visuddhimagga says a calm-first meditator may also begin insight from the four elements. The Paṭisambhidāmagga describes insight after calm, calm after insight, and the two developed as a pair.';
export const crossingRef = 'Vism XVIII.5; Paṭis II 92–93';

export const foundations = [
  {
    title: 'Settle your conduct',
    body: 'Restraint leads to freedom from remorse, then to gladness, tranquillity, happiness and concentration. Keep your precepts, and put right what weighs on you before you sit.',
    ref: 'Vism I.32',
  },
  {
    title: 'Find a teacher',
    body: 'Take your subject from someone who knows it, and report what happens honestly. Many of the points on this page are easy to misjudge alone.',
    ref: 'Vism III.57–61, 123–126',
  },
  {
    title: 'Clear what pulls at you',
    body: 'Finish or set aside unfinished business. Do the small things too: trim hair and nails, mend and wash clothes, clean the room.',
    ref: 'Vism III.29–56; IV.20',
  },
  {
    title: 'Choose a workable place',
    body: 'Not too far and not too near, quiet by day and night, sheltered from insects and weather, with simple needs met and experienced people to ask.',
    ref: 'Vism IV.19',
  },
];

export const impediments = [
  ['Dwelling', 'Only if you are caught up in its work or belongings'],
  ['Families', 'Close involvement in the joys and sorrows of supporters'],
  ['Gain', 'Offerings and invitations that fill the day'],
  ['Group', 'Students who leave you no time to practise'],
  ['Building', 'Construction or repair you must supervise'],
  ['Travel', 'A journey the mind keeps returning to'],
  ['Kin', 'Relatives or companions who are ill and need you: care for them first'],
  ['Affliction', 'Your own illness: treat it, then practise'],
  ['Books', 'Constant duties of study and recitation'],
  ['Psychic powers', 'Hard to maintain. An impediment only when a calm-first meditator turns to insight'],
];

export const session = [
  {
    title: 'Prepare the body',
    body: 'After a meal, let drowsiness pass first. Wash, sit with legs folded and the body upright, and let the posture be comfortable enough to forget. A chair is fine if your knees or back need it.',
    ref: 'Vism VIII.145, 188; IV.41',
  },
  {
    title: 'See why you are leaving the senses alone',
    body: 'Recall briefly that sense pleasures give little satisfaction and much trouble. Let a wish for something quieter arise.',
    ref: 'Vism IV.27',
  },
  {
    title: 'Gladden the mind',
    body: 'Recollect the Buddha, the Dhamma and the Saṅgha. Think: “This is the way all the awakened ones went. By it I too shall taste the happiness of seclusion.”',
    ref: 'Vism IV.27',
  },
  {
    title: 'Spread goodwill, remember death',
    body: 'Wish well to those who live near you, then to all beings. Recall that life is uncertain. These two are useful to everyone, whatever the main subject.',
    ref: 'Vism III.57–59',
  },
  {
    title: 'Take up your main practice',
    body: 'Calm first: keep to one subject and return to it whenever the mind leaves. Insight directly: begin with the elements in the body, and when the mind wanders, know the wandering and return.',
    ref: 'Vism III.60; XVIII.5; on wandering, practical advice',
  },
  {
    title: 'Look back before you rise',
    body: 'Note what helped: food, company, place, posture, the way you attended. Skilled meditators repeat the conditions that worked, as a good cook notes what the king enjoyed.',
    ref: 'Vism IV.120–122',
  },
];

export const sessionNote =
  'These sources do not set a number of minutes. Begin with a length you can keep every day, agree on it with your teacher, and lengthen it as sitting becomes easier.';

/* ----------------------------------------------------------------- Choose */

export const temperaments = [
  {
    key: 'greedy',
    label: 'Desire',
    pali: 'rāga-carita',
    signs: 'Discontent, vanity, pride, wanting more and wanting to be admired',
    subjects: ['Ten kinds of foulness', 'Mindfulness of the body (32 parts)'],
    guides: ['body', 'foulness'],
  },
  {
    key: 'hating',
    label: 'Irritation',
    pali: 'dosa-carita',
    signs: 'Anger, grudges, belittling others, envy',
    subjects: ['Four divine abidings', 'Colour kasiṇas (blue, yellow, red, white)'],
    guides: ['metta', 'abidings'],
  },
  {
    key: 'deluded',
    label: 'Dullness and confusion',
    pali: 'moha-carita',
    signs: 'Heaviness, agitation, worry, uncertainty, stubborn holding on',
    subjects: ['Mindfulness of breathing'],
    guides: ['breathing'],
  },
  {
    key: 'speculative',
    label: 'Restless thinking',
    pali: 'vitakka-carita',
    signs: 'Talkativeness, many plans, unfinished work, a mind running here and there',
    subjects: ['Mindfulness of breathing', 'A small-sized kasiṇa'],
    guides: ['breathing'],
  },
  {
    key: 'faithful',
    label: 'Devotion',
    pali: 'saddhā-carita',
    signs: 'Generosity, honesty, joy in hearing the Dhamma, trust',
    subjects: ['Recollection of the Buddha, Dhamma, Saṅgha, virtue, generosity or deities'],
    guides: ['buddha'],
  },
  {
    key: 'intelligent',
    label: 'Inquiry',
    pali: 'buddhi-carita',
    signs: 'Easy to advise, moderate, mindful, quick to feel urgency',
    subjects: ['Mindfulness of death', 'Recollection of peace', 'Defining the four elements', 'Repulsiveness of food'],
    guides: ['death', 'elements'],
  },
];

export const temperamentNote =
  'Use this as a starting point, not a verdict. The Visuddhimagga itself says that such signs are only the opinion of teachers, that many people are mixed, and that a teacher should question the student. It adds that every wholesome subject weakens greed, hatred and delusion.';
export const temperamentRef = 'Vism III.74, 95–96, 121–122';

export const REACH_LEVELS = ['Access', '1st jhāna', '2nd jhāna', '3rd jhāna', '4th jhāna'];

// `levels` holds indexes into REACH_LEVELS.
export const reach = [
  {
    name: 'Ten kasiṇas',
    detail: 'Earth, water, fire, air, blue, yellow, red, white, light, limited space',
    count: 10,
    levels: [0, 1, 2, 3, 4],
    sign: true,
    guide: 'kasina',
  },
  { name: 'Mindfulness of breathing', detail: 'Ānāpānassati', count: 1, levels: [0, 1, 2, 3, 4], sign: true, guide: 'breathing' },
  {
    name: 'Goodwill, compassion, gladness',
    detail: 'Mettā, karuṇā, muditā',
    count: 3,
    levels: [0, 1, 2, 3],
    sign: false,
    guide: 'metta',
  },
  {
    name: 'Equanimity',
    detail: 'Upekkhā, for one who already has the third jhāna through the other three',
    count: 1,
    levels: [4],
    sign: false,
    guide: 'abidings',
  },
  { name: 'Mindfulness of the body', detail: 'The 32 parts', count: 1, levels: [0, 1], sign: true, guide: 'body' },
  { name: 'Ten kinds of foulness', detail: 'Stages of a corpse', count: 10, levels: [0, 1], sign: true, guide: 'foulness' },
  {
    name: 'Eight recollections',
    detail: 'Buddha, Dhamma, Saṅgha, virtue, generosity, deities, death, peace',
    count: 8,
    levels: [0],
    sign: false,
    guide: 'buddha',
  },
  { name: 'Repulsiveness of food', detail: 'Āhāre paṭikūla-saññā', count: 1, levels: [0], sign: false },
  { name: 'Defining the four elements', detail: 'Catudhātu-vavatthāna', count: 1, levels: [0], sign: false, guide: 'elements' },
  {
    name: 'Four immaterial states',
    detail: 'Space, consciousness, nothingness, neither perception nor non-perception; after the fourth jhāna with a kasiṇa',
    count: 4,
    levels: [4],
    sign: false,
  },
];
export const reachNote =
  'Reaching only access is not a lesser choice. Every one of the forty can support insight. Equanimity and the immaterial states are not for beginners; the other thirty-five are open to them.';
export const reachRef = 'Vism III.104–107, 117–120';

/* --------------------------------------------------------------- Practise */

export const guides = [
  {
    id: 'breathing',
    group: 'A subject for daily life',
    title: 'Mindfulness of breathing',
    pali: 'Ānāpānassati',
    goodFor: 'Scattered thinking, dullness',
    reaches: 'All four jhānas',
    summary:
      'Know the natural breath at the one place where it touches. Do not control it, follow it or picture it. The object grows finer as the mind grows quiet, so mindfulness must grow sharper with it.',
    before: 'Sit upright and let the body breathe as it wishes. Find where the breath touches most clearly: the tip of the nose or the upper lip.',
    steps: [
      {
        title: 'Count slowly',
        body: 'Count each breath as it becomes clear. Finish a round at any number from five to ten. Fewer than five cramps the mind, more than ten makes it lean on the numbers, and gaps make it wonder whether the count is complete.',
        ref: 'Vism VIII.190–192',
      },
      {
        title: 'Count quickly',
        body: 'When the breaths are plain, count them at the touch point as they come, one after another, without following them in or out. Continue until mindfulness stays on the breath without numbers.',
        ref: 'Vism VIII.193–195',
      },
      {
        title: 'Stay connected',
        body: 'Drop the counting and stay with the breath without a break. Know a long breath as long and a short breath as short. Do not chase it to the chest and navel.',
        ref: 'Vism VIII.163–169, 196–197',
      },
      {
        title: 'Know the whole breath from one place',
        body: 'Know the beginning, middle and end of each breath while attention remains at the touch point. A gatekeeper checks each person at the gate and does not follow them into town. A person sawing wood watches where the teeth meet the log, yet knows the whole stroke.',
        ref: 'Vism VIII.171, 199–202; Paṭis I 171',
      },
      {
        title: 'Let it become calm',
        body: 'As body and mind settle, the breath turns faint, like the fading sound of a struck gong. Do not strengthen it. Let your attention become finer to match.',
        ref: 'Vism VIII.175–184, 208',
      },
      {
        title: 'Settle on the sign when it comes',
        body: 'In time a sign may appear. Do not study its colour or shape. Let the mind rest on it, and tell your teacher. With the sign the hindrances are held down and the mind is in access.',
        ref: 'Vism VIII.214–221',
      },
    ],
    sign: 'It differs from person to person because perception differs. For some it is a light touch, like cotton or a draught. For others it looks like a star, a gem, a pearl, a wisp of smoke, a cobweb, a film of cloud, a lotus, the moon or the sun.',
    signRef: 'Vism VIII.214–216',
    mistakes: [
      {
        problem: 'The breath has vanished',
        remedy: 'Do not get up or change posture. You are still breathing: only the unborn, the drowned, the unconscious, the dead and those in certain deep attainments are not. Place mindfulness at the usual touch point and wait, as a farmer waits for the oxen at their drinking place.',
        ref: 'Vism VIII.209–213',
      },
      {
        problem: 'I keep breathing on purpose',
        remedy: 'Attend only to the touch. The practice is knowing the breath, not producing it.',
        ref: 'Vism VIII.196–202',
      },
      {
        problem: 'The mind flickers between breath and sign',
        remedy: 'Sign, in-breath and out-breath are not the object of one single moment of mind, yet none of them need be lost. Keep mindfulness at the touch point, as the sawyer keeps it where the teeth meet the wood, and do not reach from one to the other.',
        ref: 'Vism VIII.201–202; Paṭis I 170–171',
      },
    ],
    insight:
      'After emerging from concentration, see that the breath depends on body and mind, as air from a bellows depends on the bag and the effort. Breath and body are matter; the knowing of them is mind.',
    insightRef: 'Vism VIII.223–224',
  },
  {
    id: 'metta',
    group: 'A subject for daily life',
    title: 'Goodwill',
    pali: 'Mettā',
    goodFor: 'Irritation, resentment, loneliness',
    reaches: 'First three jhānas',
    summary:
      'Wish for the happiness of others as naturally as you wish for your own, person by person, until you no longer prefer one to another.',
    before: 'Reflect on the harm of anger and the benefit of patience. Hatred must be seen as a danger before it can be put down.',
    steps: [
      {
        title: 'Take yourself as the example',
        body: '“May I be happy and free from suffering.” This alone does not lead to absorption. It lets you know from inside what you are wishing for others.',
        ref: 'Vism IX.8–10',
      },
      {
        title: 'Someone you respect',
        body: 'Bring to mind a living teacher or benefactor. Recall their kindness and good qualities, then wish: “May this good person be happy and free from suffering.”',
        ref: 'Vism IX.11',
      },
      {
        title: 'A very dear friend',
        body: 'When the wish flows easily, turn it to a close friend. Watch that goodwill does not become longing.',
        ref: 'Vism IX.12',
      },
      {
        title: 'A neutral person',
        body: 'Choose someone you neither like nor dislike, and make them as dear as the friend.',
        ref: 'Vism IX.12',
      },
      {
        title: 'A person who has hurt you',
        body: 'Only now, and only if there is one. Aim first at the warmth you felt for the neutral person. If resentment returns, go back to an easier person and come again.',
        ref: 'Vism IX.12–14',
      },
      {
        title: 'Break down the barriers',
        body: 'Continue until self, friend, neutral and hostile person are held alike. If robbers demanded one of the four, you could not choose. With that evenness, the sign and access arise together.',
        ref: 'Vism IX.40–43',
      },
      {
        title: 'Spread it in every direction',
        body: 'With a settled mind, pervade one direction, then the others, above, below and around, to all beings without limit.',
        ref: 'Vism IX.44–48',
      },
    ],
    sign: 'There is no visual sign. The breaking of the barriers itself serves as the sign.',
    signRef: 'Vism IX.43; VI.81',
    mistakes: [
      {
        problem: 'Whom should I not begin with?',
        remedy: 'At first avoid the disliked, the very dear, the neutral and the hostile. Do not direct it to a particular person you may desire. Do not use someone who has died: absorption cannot arise.',
        ref: 'Vism IX.4–7',
      },
      {
        problem: 'Goodwill turns into attachment',
        remedy: 'Affection with greed is the near enemy: it also sees good qualities, so it slips in unnoticed. Return to a wish that asks nothing back.',
        ref: 'Vism IX.93, 98',
      },
      {
        problem: 'I cannot let go of anger',
        remedy: 'Remember some good point in the person, even one. If there is none, feel compassion. Reflect that both of you own your deeds, and that anger first burns the one who holds it. If you can, give or accept a gift.',
        ref: 'Vism IX.16–39',
      },
    ],
    insight: 'After emerging, see the goodwill, the joy and the knowing mind as conditioned states that arose and passed.',
    insightRef: 'Vism XVIII.3',
  },
  {
    id: 'abidings',
    group: 'A subject for daily life',
    title: 'Compassion, gladness, equanimity',
    pali: 'Karuṇā, muditā, upekkhā',
    goodFor: 'Cruelty, envy and boredom, favouritism',
    reaches: 'Compassion and gladness: first three jhānas. Equanimity: the fourth',
    summary:
      'Each has its own starting person and its own wish. Then each moves through the other people and breaks the barriers, as goodwill does.',
    before: 'Goodwill is the easiest first training. Equanimity in particular needs the third jhāna reached through the others.',
    steps: [
      {
        title: 'Compassion: begin with someone in distress',
        body: 'See or recall a person in great misery and wish: “If only they could be freed from this suffering!” Then extend it to a dear, a neutral and a hostile person.',
        ref: 'Vism IX.78–80',
      },
      {
        title: 'If you meet no one suffering',
        body: 'Think of someone prosperous who does harm. They resemble a condemned person enjoying a last meal on the way to execution.',
        ref: 'Vism IX.78–79',
      },
      {
        title: 'Gladness: begin with a cheerful friend',
        body: 'On seeing or hearing of their happiness, think: “How good, how excellent!” If they have fallen on hard times, recall their past or future success. Then extend it to a neutral and a hostile person.',
        ref: 'Vism IX.84–86',
      },
      {
        title: 'Equanimity: begin with a neutral person',
        body: 'After emerging from the third jhāna of the other three, see how near they lie to liking and disliking. Regard beings as owners of their deeds, first the neutral person, then the dear, the hostile and oneself.',
        ref: 'Vism IX.88–90, 96',
      },
    ],
    sign: 'As with goodwill, the breaking of the barriers serves as the sign.',
    signRef: 'Vism VI.81',
    mistakes: [
      { problem: 'Compassion becomes sorrow', remedy: 'Worldly grief is its near enemy. Compassion wishes suffering to end; it does not sink with it.', ref: 'Vism IX.94, 99' },
      { problem: 'Gladness becomes excitement', remedy: 'Worldly joy is its near enemy. Rejoice in the other person’s good, not in what it brings you.', ref: 'Vism IX.95, 100' },
      { problem: 'Equanimity becomes not caring', remedy: 'The indifference of not knowing is its near enemy. True equanimity understands kamma and stays even.', ref: 'Vism IX.96, 101' },
    ],
    insight: 'After emerging, discern the feeling, perception and intention present in that state as mind, and what supports them as matter.',
    insightRef: 'Vism XVIII.3–4',
  },
  {
    id: 'buddha',
    group: 'Recollection and urgency',
    title: 'Recollection of the Buddha',
    pali: 'Buddhānussati',
    goodFor: 'Discouragement, fear, a dry mind',
    reaches: 'Access',
    summary:
      'The object is the Buddha’s qualities, not an image. Understand each quality first. Then bring the reasons to mind, not merely the words.',
    before: 'Go somewhere quiet and study the nine qualities until each one means something to you.',
    steps: [
      {
        title: 'Recite with understanding',
        body: '“Iti pi so Bhagavā arahaṃ sammāsambuddho vijjācaraṇasampanno sugato lokavidū anuttaro purisadammasārathi satthā devamanussānaṃ buddho Bhagavā.”',
        ref: 'Vism VII.2',
      },
      {
        title: 'Take one quality at a time',
        body: '“That Blessed One is arahaṃ for these reasons: he is far from all defilements, he has destroyed them as enemies, he has broken the spokes of the wheel of rebirth, he is worthy of offerings, and he does no evil even in secret.”',
        ref: 'Vism VII.4–25',
      },
      {
        title: 'Continue through the rest',
        body: 'Fully awakened by himself; perfect in knowledge and conduct; well gone; knower of the worlds; unsurpassed trainer of those who can be tamed; teacher of gods and humans; awakened; blessed.',
        ref: 'Vism VII.26–64',
      },
      {
        title: 'Let joy lead to calm',
        body: 'While the mind is with these qualities, greed, hatred and delusion have no hold on it. Happiness arises, then tranquillity, then ease, and the mind becomes concentrated.',
        ref: 'Vism VII.65–66',
      },
    ],
    sign: 'No sign is expected. The qualities are deep and many, so the mind reaches access and not absorption.',
    signRef: 'Vism III.117; VII.66',
    mistakes: [
      { problem: 'The recitation has become mechanical', remedy: 'Stop at one quality and bring one reason or event that shows it. Go on only when it is felt.', ref: 'Vism VII.2–3; coursebook' },
      { problem: 'My faith is not strong enough', remedy: 'Firm confidence makes this practice easier, and it is complete in noble disciples. An ordinary person of purified virtue can also succeed.', ref: 'Vism VII.121, 127' },
    ],
    insight: 'The confidence and joy gained here can brighten a tired mind in any other practice.',
    insightRef: 'Vism IV.56, 63',
    extra: 'Recollection of the Dhamma uses the same method with its six qualities: well proclaimed, visible here and now, immediate, inviting one to come and see, leading onward, to be known by the wise for themselves (Vism VII.68–88).',
  },
  {
    id: 'death',
    group: 'Recollection and urgency',
    title: 'Mindfulness of death',
    pali: 'Maraṇassati',
    goodFor: 'Complacency, delay, clinging',
    reaches: 'Access',
    summary:
      'Remember, wisely and steadily, that this life faculty will be cut off. Done well, it brings urgency and freedom from fear, not gloom.',
    before: 'If grief is fresh or low mood is heavy, speak with your teacher first and begin with goodwill or recollection of the Buddha.',
    steps: [
      {
        title: 'Repeat the reminder',
        body: '“Death will take place, the life faculty will be cut off” (maraṇaṃ bhavissati, jīvitindriyaṃ upacchijjissati), or simply “death, death” (maraṇaṃ, maraṇaṃ).',
        ref: 'Vism VIII.4',
      },
      {
        title: 'Hold it with three things',
        body: 'Mindfulness, a sense of urgency, and understanding. Without these, thinking of a loved one’s death brings sorrow, an enemy’s brings gladness, a stranger’s brings nothing, and one’s own brings fear.',
        ref: 'Vism VIII.5–6',
      },
      {
        title: 'If that is not enough, reflect in eight ways',
        body: 'Death comes like a murderer with raised sword. All success ends in ruin. Even the great and the awakened died. The body is shared with many creatures and causes of death. Life is frail. Its end gives no sign of time or place. Its span is short. In the strict sense life lasts a single moment of consciousness.',
        ref: 'Vism VIII.8–39',
      },
      {
        title: 'Let mindfulness settle on it',
        body: 'With repeated attention the hindrances are suppressed and the mind reaches access.',
        ref: 'Vism VIII.7, 40',
      },
    ],
    sign: 'No visual sign is expected.',
    signRef: 'Vism III.117',
    mistakes: [
      { problem: 'It makes me anxious', remedy: 'Fear shows that urgency has lost its understanding. Return to the plain fact that what is born must die, for everyone alike, or change to recollection of the Buddha.', ref: 'Vism VIII.5–6' },
      { problem: 'It leaves me unmoved', remedy: 'Recall people once seen enjoying life who have since died, then return to the phrase.', ref: 'Vism VIII.6' },
    ],
    insight: 'As it grows, perception of impermanence grows with it, followed by perception of pain and not-self.',
    insightRef: 'Vism VIII.41',
  },
  {
    id: 'body',
    group: 'Body and matter',
    title: 'The thirty-two parts of the body',
    pali: 'Kāyagatāsati',
    goodFor: 'Sensual desire, vanity',
    reaches: 'First jhāna',
    summary:
      'Learn the parts by heart, see each one clearly, and let its unattractive nature become plain. It is a remedy for infatuation, not a reason to hate the body.',
    before: 'Learn the list from a teacher and recite it aloud. The commentaries praise recitation even for one who knows it well: it keeps the mind from running here and there.',
    parts: [
      ['Skin group', 'Head hairs, body hairs, nails, teeth, skin'],
      ['Kidney group', 'Flesh, sinews, bones, bone marrow, kidney'],
      ['Lungs group', 'Heart, liver, midriff, spleen, lungs'],
      ['Brain group', 'Bowels, entrails, gorge, dung, brain'],
      ['Fat group', 'Bile, phlegm, pus, blood, sweat, fat'],
      ['Urine group', 'Tears, grease, spittle, snot, oil of the joints, urine'],
    ],
    partsRef: 'Vism VIII.48–55',
    steps: [
      { title: 'Recite aloud', body: 'Go forward through the first group, then backward. Add one group at a time until you can go through all thirty-two both ways.', ref: 'Vism VIII.49–56' },
      { title: 'Recite in the mind', body: 'Do the same silently. Spoken recitation supports mental recitation, and that supports seeing.', ref: 'Vism VIII.57' },
      { title: 'Define each part in five ways', body: 'Its colour, its shape, whether it is above or below the navel, its place in the body, and what bounds it.', ref: 'Vism VIII.58–59' },
      { title: 'Attend to its unattractiveness', body: 'In order, not too fast, not too slowly, without distraction. When the parts are clear, let the names go and stay with repulsiveness itself.', ref: 'Vism VIII.61–67' },
      { title: 'Let the unclear parts drop', body: 'Leave the parts that do not appear and keep those that do, until one stands out. A monkey driven through thirty-two palms finally settles in one.', ref: 'Vism VIII.68–70' },
    ],
    sign: 'The learning sign is the part seen clearly in colour, shape, direction, place and boundary. The counterpart sign is its repulsiveness in every aspect.',
    signRef: 'Vism VIII.141',
    mistakes: [
      { problem: 'I feel disgust or hatred for my body', remedy: 'Stop and turn to goodwill. The purpose is to loosen desire, not to feed aversion. If you have a troubled history with food or body image, take this up only with a teacher.', ref: 'Practical advice' },
      { problem: 'The parts blur together', remedy: 'Slow down. Keep the fixed order, and separate each part from the others: “head hairs are not body hairs.”', ref: 'Vism VIII.59, 62–64' },
    ],
    insight: 'The same parts can be taken as elements instead of as unattractive. Then the practice belongs to insight.',
    insightRef: 'Vism VIII.60',
  },
  {
    id: 'foulness',
    group: 'Body and matter',
    title: 'Contemplating foulness',
    pali: 'Asubha',
    goodFor: 'Strong attraction to bodies',
    reaches: 'First jhāna',
    summary:
      'Traditionally practised with a corpse in one of ten stages, under a teacher’s close instruction. For most people the same nature is considered in the living body.',
    before: 'Do not seek out a corpse on your own. The texts prescribe a teacher’s instructions, informing a senior monk, marking the surroundings and preparing for fear.',
    steps: [
      { title: 'Consider the living body', body: 'It is a frame of bones bound by sinews, covered with flesh, wrapped in skin, with openings that must be washed every day.', ref: 'Vism VI.88–90' },
      { title: 'See what adornment does', body: 'Washing, clothing, scent and ornament make it look like something to be held as “I” and “mine”.', ref: 'Vism VI.90' },
      { title: 'Notice what happens when a part falls', body: 'A hair, a nail or spittle once separated is touched by no one. It was the same while it was attached.', ref: 'Vism VI.91–92' },
      { title: 'Rest in the understanding', body: 'Let the pull of attraction weaken. If desire returns, go back over the reflection calmly.', ref: 'Vism VI.93' },
    ],
    sign: 'With a corpse as object, the learning sign looks hideous and frightening. The counterpart sign is still and whole.',
    signRef: 'Vism VI.66–81',
    mistakes: [
      { problem: 'Fear arises', remedy: 'A sign may seem to move or come near. Stay still, establish mindfulness and reflect that it is born of perception. Then tell your teacher.', ref: 'Vism VI.56–57' },
      { problem: 'Why only the first jhāna?', remedy: 'The object repels the mind, so directed thought must hold it there, as a rudder steadies a boat in a rapid current.', ref: 'Vism VI.86' },
    ],
    insight: 'The unattractive aspect is a companion to seeing what is painful. It is taken up again in the later insight knowledges.',
    insightRef: 'Vism XXI.48',
  },
  {
    id: 'elements',
    paths: ['calm', 'insight'],
    group: 'Body and matter',
    insightGroup: 'First, matter',
    title: 'Defining the four elements',
    pali: 'Catudhātu-vavatthāna',
    goodFor: 'Beginning insight, fear, strong sense of self',
    reaches: 'Access',
    summary:
      'Look past “my body” to four plain qualities that can be felt. This is the doorway for those who begin with insight. It can also be taken as a calm subject, up to access.',
    before: 'Learn the qualities until you can recognise each one directly in the body.',
    table: {
      head: ['Element', 'What to feel', 'Where it is plain'],
      rows: [
        ['Earth (paṭhavī)', 'Hardness, roughness, stiffness', 'Teeth, bones, nails: 20 parts'],
        ['Water (āpo)', 'Cohesion, fluidity', 'Blood, sweat, tears: 12 parts'],
        ['Fire (tejo)', 'Heat, ripening', 'Warmth, ageing, fever, digestion: 4 ways'],
        ['Air (vāyo)', 'Distension, movement', 'Breath, belly, limbs: 6 ways'],
      ],
      ref: 'Vism XI.31–41',
    },
    steps: [
      { title: 'Turn to the whole body', body: 'Sit alone and advert to the entire body, not to one spot.', ref: 'Vism XI.41' },
      { title: 'Discern in brief', body: '“What is stiff or rough is the earth element. What binds or flows is the water element. What ripens or is hot is the fire element. What distends or moves is the air element.”', ref: 'Vism XI.41' },
      { title: 'If that is unclear, go part by part', body: 'Use the 42 aspects: 20 of earth, 12 of water, 4 of fire and 6 of air. “Head hairs are earth element, not a being.”', ref: 'Vism XI.38–40, 45–85' },
      { title: 'Move from names to qualities', body: 'Start with the names. As the mind steadies, let go of the words and stay with the characteristics themselves. Some concepts will be mixed in at first; that is no obstruction.', ref: 'Vism-ṭ; Vipassanā coursebook, Lesson 2' },
      { title: 'See mere elements', body: 'Review them again and again as elements only, without a being or a soul. A butcher who has cut up a cow no longer thinks “cow” but “meat”.', ref: 'Vism XI.30, 41–42' },
    ],
    sign: 'No counterpart sign is expected. The mind settles in access because its object is a real characteristic, not a concept.',
    signRef: 'Vism XI.42',
    mistakes: [
      { problem: 'I am only thinking about it', remedy: 'Touch the tongue to the teeth for hardness, notice warmth in the palms, feel the belly move. Know the quality, then widen to the whole body.', ref: 'Practical advice' },
    ],
    insight: 'Stay with the elements until they are quite clear throughout the body. Then discern the matter that depends on them, such as colour, smell, taste and the sense organs, and after that the mind that knows them. This is where purification of view begins.',
    insightRef: 'Vism XVIII.5–8, 23',
  },
  {
    id: 'mind',
    paths: ['insight'],
    group: 'Then, mind',
    title: 'The mind that knows',
    pali: 'Arūpa-pariggaha',
    goodFor: 'When the elements are clear',
    reaches: 'Purification of view',
    summary:
      'Each time hardness, heat or movement is known, there is also a knowing of it. Turn from what is known to the knowing, and find what arises together with it.',
    before: 'Begin only when matter is quite clear. The Visuddhimagga warns that whoever leaves it after seeing one or two material states falls away from the practice.',
    table: {
      head: ['Doorway', 'What stands out first', 'What you then find with it'],
      rows: [
        ['Contact (phassa)', 'The first meeting of mind and object', 'Feeling, perception, intention, consciousness'],
        ['Feeling (vedanā)', 'How the object is felt: pleasant, painful or neither', 'Perception, contact, intention, consciousness'],
        ['Consciousness (viññāṇa)', 'The bare knowing of the object', 'Feeling, perception, contact, intention'],
      ],
      ref: 'Vism XVIII.18–21',
    },
    steps: [
      { title: 'Return to one clear element', body: 'Attend to hardness, for example, wherever it is plain in the body.', ref: 'Vism XVIII.19' },
      { title: 'Notice what stands out in the knowing', body: 'For one person it is contact, for another feeling, for another consciousness. Use the one that is plain to you.', ref: 'Vism XVIII.18–21' },
      { title: 'Find the states that come with it', body: 'Feeling, perception, intention and consciousness arise together. Discern them one by one with the same object.', ref: 'Vism XVIII.19–21' },
      { title: 'Go through the sense doors', body: 'When you see, hear, smell, taste, touch or think, know the door and what appears there, and know the consciousness that arises. With eye and sight, for example, both are matter; the seeing is mind.', ref: 'Vism XVIII.8–11' },
      { title: 'Separate the two', body: 'What bends towards an object is mind. What is altered by cold, heat and the like is matter. Beyond these two there is no being or person to be found.', ref: 'Vism XVIII.3–4, 8, 24' },
    ],
    sign: 'No sign or light is needed. As matter becomes clear and free of confusion, the mind that has it as object becomes plain by itself.',
    signRef: 'Vism XVIII.15–17',
    mistakes: [
      { problem: 'I cannot find the mind', remedy: 'Do not give up, and do not search harder for it. Go back and make matter clearer, as you would polish a dusty mirror until the face appears.', ref: 'Vism XVIII.15–17' },
      { problem: 'I keep thinking “I am feeling this”', remedy: 'See two things leaning on each other like two sheaves of reeds. Mind wishes to move, matter moves. Neither can do it alone, and no third thing is directing them.', ref: 'Vism XVIII.32–36' },
    ],
    insight: 'When you see only mind and matter, ask what each depends on. That is the work of the next stage, overcoming doubt.',
    insightRef: 'Vism XIX.1–4',
  },
  {
    id: 'walking',
    paths: ['insight'],
    group: 'In movement',
    title: 'Walking and daily movement',
    pali: 'Iriyāpatha, sampajañña',
    goodFor: 'Restlessness, and practice through the day',
    reaches: 'Insight concentration',
    summary:
      'Walking shows mind and matter working together: a wish to move, then movement. Later the same step shows each part ending before the next begins.',
    before: 'Choose a level path where you will not be disturbed. Steps 1 to 3 can be used early. Keep steps 4 and 5 until mind, matter and their conditions are clear.',
    table: {
      head: ['Part of the step', 'What happens', 'Strongest elements'],
      rows: [
        ['Lifting up', 'The foot leaves the ground', 'Fire and air'],
        ['Shifting forward', 'It moves to the front', 'Fire and air'],
        ['Shifting sideways', 'It moves aside to avoid a thorn or stump', 'Fire and air'],
        ['Lowering down', 'It is let down', 'Earth and water'],
        ['Placing down', 'It touches the ground', 'Earth and water'],
        ['Fixing down', 'It is pressed down as the other foot lifts', 'Earth and water'],
      ],
      ref: 'Vism XX.62–64',
    },
    steps: [
      { title: 'Know the elements in the step', body: 'Feel movement and lightness as the foot rises, weight and hardness as it comes down.', ref: 'Vism XI.92; XX.64' },
      { title: 'Notice the wish to move', body: 'Before the foot lifts there is a wish to lift it. The wish is mind; the moving foot is matter. Like a marionette, the pair walks and stands with no one inside.', ref: 'Vism XVIII.31, 34' },
      { title: 'Carry it into the day', body: 'Know going forward and back, looking ahead and aside, bending and stretching in the same way.', ref: 'Vism XX.61; coursebook, Lesson 4' },
      { title: 'See each part end', body: 'What occurred in the lifting ceased there and did not reach the shifting forward. Each part breaks up in its own place, like sesame seeds crackling in a hot pan.', ref: 'Vism XX.65' },
      { title: 'Then see the three characteristics', body: 'Because it ends there it is impermanent, and so painful and not self. Comprehend the mind that saw it in the same way.', ref: 'Vism XX.65, 79' },
    ],
    sign: 'No sign and no jhāna are expected from the postures. The coursebook explains that they bring insight concentration, which supports the path.',
    signRef: 'Vipassanā coursebook, Lesson 4',
    mistakes: [
      { problem: 'The parts of the step blur together', remedy: 'Use two parts, lifting and placing, and add the others when these are clear. Slow down only as much as you can stay natural.', ref: 'Practical advice' },
      { problem: 'I am repeating “impermanent” in words', remedy: 'Drop the word and watch one movement end. If mind and matter are not clear, go back to them first.', ref: 'Practical advice; coursebook, Lesson 4' },
    ],
    insight: 'Seeing states end part by part prepares the knowledge of rise and fall. Continue with the shared path.',
    insightRef: 'Vism XX.66–67, 93–104',
  },
  {
    id: 'kasina',
    group: 'For a period of retreat',
    title: 'Earth kasiṇa',
    pali: 'Paṭhavī-kasiṇa',
    goodFor: 'Every temperament, given time and seclusion',
    reaches: 'All four jhānas, and a base for the immaterial states',
    summary:
      'Gaze at a plain disk until it appears just as clearly with the eyes closed. This is the model on which the Visuddhimagga explains the whole training in calm.',
    before: 'Prepare a smooth disk of dawn-coloured clay, a span and four fingers across, free of grass, grit and sand. Avoid blue, yellow, red and white. Sit two and a half cubits away on a seat a span and four fingers high.',
    steps: [
      { title: 'Open the eyes evenly', body: 'Look as you look at your face in a mirror. Too wide tires the eyes; too narrow makes the disk dim and the mind dull.', ref: 'Vism IV.27–28' },
      { title: 'Hold the idea “earth”', body: 'Do not examine the colour or attend to hardness. Take the disk as a whole and repeat “earth, earth” (paṭhavī, paṭhavī).', ref: 'Vism IV.29' },
      { title: 'Eyes open, eyes closed', body: 'Look for a while, then close the eyes and attend. Do this a hundred times, a thousand times or more.', ref: 'Vism IV.29' },
      { title: 'Leave the disk behind', body: 'When it appears the same with eyes closed as open, the learning sign has arisen. Return to your room and develop the sign there. Go back to the disk only if the sign is lost.', ref: 'Vism IV.30' },
      { title: 'Strike the sign with attention', body: 'Apply the mind to it again and again. The hindrances subside, and the counterpart sign breaks out as if from the learning sign.', ref: 'Vism IV.31' },
      { title: 'Guard it and extend it', body: 'Protect the sign through suitable living. Later, decide a limit and extend it by one finger, two, three, four, then a span and more.', ref: 'Vism IV.34, 126–127' },
    ],
    sign: 'The learning sign still shows the faults of the disk. The counterpart sign is a hundred or a thousand times purer, like a mirror drawn from its case or the moon coming out from cloud.',
    signRef: 'Vism IV.31',
    mistakes: [
      { problem: 'I see an after-image. Is that the sign?', remedy: 'An after-image fades and shifts colour within moments. The learning sign appears whenever you turn to it, exactly as the disk did. Ask your teacher before drawing a conclusion.', ref: 'Practical advice, after Vism IV.30' },
      { problem: 'My eyes hurt', remedy: 'You are looking too hard. Rest, then use shorter looks and longer periods with the eyes closed.', ref: 'Vism IV.28' },
      { problem: 'The sign disappears', remedy: 'Return to the prepared disk, raise the learning sign again, then go back and continue.', ref: 'Vism IV.30' },
    ],
    insight: 'After emerging from jhāna, discern its factors as mind and the bodily support of that mind as matter.',
    insightRef: 'Vism XVIII.3–4',
    extra: 'The other kasiṇas follow the same method with water in a bowl, a flame seen through an opening, moving treetops or the touch of wind, coloured flowers or cloth, a circle of light, or an opening in a wall (Vism V).',
  },
];

/* ----------------------------------------------------------------- Deepen */

export const signs = [
  { title: 'Preliminary sign', pali: 'parikamma-nimitta', body: 'The object itself: the disk, the touch of the breath, the part of the body. You must keep bringing the mind back.', level: 'Preliminary concentration' },
  { title: 'Learning sign', pali: 'uggaha-nimitta', body: 'The object is now held in the mind and appears as clearly without looking. It still has the faults of the original.', level: 'Preliminary concentration' },
  { title: 'Counterpart sign', pali: 'paṭibhāga-nimitta', body: 'A purified appearance, free of those faults. When it arises, the hindrances are suppressed.', level: 'Access concentration' },
  { title: 'Absorption', pali: 'appanā', body: 'The jhāna factors are strong and the mind stays unified without falling back.', level: 'Absorption' },
];
export const signsRef = 'Vism IV.30–33';
export const signsNote =
  'Access is like a small child who stands up and keeps falling: the factors are present but weak. Absorption is like a healthy person who can stand all day. Only 22 of the 40 subjects have a counterpart sign.';

export const factorColumns = ['1st jhāna', '2nd jhāna', '3rd jhāna', '4th jhāna'];
export const factors = [
  { name: 'Applied thought', pali: 'vitakka', does: 'Places the mind on the object', counters: 'Sloth and torpor', in: [0] },
  { name: 'Sustained thought', pali: 'vicāra', does: 'Keeps it there', counters: 'Doubt', in: [0] },
  { name: 'Happiness', pali: 'pīti', does: 'Refreshes body and mind', counters: 'Ill will', in: [0, 1] },
  { name: 'Bliss', pali: 'sukha', does: 'Contents the mind', counters: 'Restlessness and worry', in: [0, 1, 2] },
  { name: 'Equanimity', pali: 'upekkhā', does: 'Neither pleased nor pained', counters: '', in: [3] },
  { name: 'One-pointedness', pali: 'ekaggatā', does: 'Unifies the mind on one object', counters: 'Sensual desire', in: [0, 1, 2, 3] },
];
export const factorsRef = 'Vism IV.79–106, 139–198; coursebook, Lessons 14–24';
export const factorsNote =
  'This is the fourfold reckoning. The fivefold reckoning lets go of applied thought and sustained thought in two separate steps. To move up: master the present jhāna, emerge, see its coarser factors as gross and the next as peaceful, then return to the same sign.';

export const balance = [
  {
    key: 'slack',
    label: 'Slack',
    feels: 'Heavy, drifting, losing interest in the object',
    does: 'Rouse it',
    factors: 'Investigation, energy, happiness',
    how: [
      'Ask a question about the practice and look for the answer in experience.',
      'Remember what your effort is for, and the road the awakened ones took.',
      'Recollect the Buddha, Dhamma, Saṅgha, your virtue or your generosity.',
      'Attend to light, change posture, go into the open air.',
    ],
    image: 'To make a small fire blaze, add dry grass and blow on it.',
    ref: 'Vism IV.51–56',
  },
  {
    key: 'even',
    label: 'Even',
    feels: 'Steady on the object, neither idle, agitated nor bored',
    does: 'Leave it alone',
    factors: 'Mindfulness, looking on',
    how: ['Do not push, restrain or cheer it on.', 'Keep watching. Mindfulness is wanted everywhere, like salt in every dish.'],
    image: 'A charioteer does not interfere when the horses run evenly.',
    ref: 'Vism IV.49, 64',
  },
  {
    key: 'agitated',
    label: 'Agitated',
    feels: 'Straining, excited, planning, unable to rest',
    does: 'Calm it',
    factors: 'Tranquillity, concentration, equanimity',
    how: [
      'Relax the body, and see to food, climate and a comfortable posture.',
      'Recall how calm arose before and attend in the same way.',
      'Give up expecting a result from this sitting.',
      'Regard beings and things with neutrality.',
    ],
    image: 'To put out a great fire, add wet grass and scatter earth on it.',
    ref: 'Vism IV.57–62',
  },
  {
    key: 'joyless',
    label: 'Joyless',
    feels: 'Dry, discouraged, seeing no point',
    does: 'Encourage it',
    factors: 'Urgency, then confidence',
    how: [
      'Review the grounds for urgency: birth, ageing, sickness, death, the lower worlds, and suffering past, future and present.',
      'Then gladden the mind by recollecting the Buddha, Dhamma and Saṅgha.',
    ],
    image: 'First see why the journey matters, then remember who has made it.',
    ref: 'Vism IV.63',
  },
];

export const faculties = [
  { left: 'Faith', right: 'Understanding', leftExcess: 'Trusts without reason', rightExcess: 'Becomes clever and hard to help' },
  { left: 'Energy', right: 'Concentration', leftExcess: 'Becomes restless', rightExcess: 'Becomes idle' },
];
export const facultiesNote =
  'Mindfulness can never be too strong. In calm practice strong faith is helpful and concentration may lead. In insight practice understanding may lead.';
export const facultiesRef = 'Vism IV.45–49';

export const suitables = [
  ['Dwelling', 'Try each available place for three days. Keep the one where mindfulness settles.'],
  ['Resort', 'Where you obtain food: not too far, and easy to find what you need.'],
  ['Speech', 'Avoid aimless talk. Even talk on Dhamma should be moderate.'],
  ['People', 'Keep company with those who are calm. Agitated company can cost you the sign.'],
  ['Food', 'Sweet suits some people and sour suits others. Notice which steadies you.'],
  ['Climate', 'Cool suits some and warm suits others.'],
  ['Posture', 'Test walking, standing, sitting and lying for three days each.'],
];
export const suitablesRef = 'Vism IV.34–41';

export const masteries = [
  ['Adverting', 'Turn to each jhāna factor at will'],
  ['Attaining', 'Enter quickly, whenever you wish'],
  ['Resolving', 'Stay for the time you decided'],
  ['Emerging', 'Come out exactly when intended'],
  ['Reviewing', 'Look back over the factors clearly'],
];
export const masteriesRef = 'Vism IV.131–136; Paṭis I 100';
export const masteriesNote =
  'A beginner should enter often and review little. Someone who reaches for the second jhāna too early may lose the first as well, like an inexperienced mountain cow that lifts its back foot before the front one is firm (Vism IV.129–130).';

/* ---------------------------------------------------------------- Insight */

// Calm first, step 4.
export const turning = [
  { title: 'Come out of the concentration', body: 'Emerge from any jhāna except the base of neither perception nor non-perception, which is too subtle for a beginner to discern. If you have access only, begin from access.', ref: 'Vism XVIII.3; Vism-ṭ' },
  { title: 'Discern the factors that were there', body: 'Look at applied thought, sustained thought, happiness and the rest, and at the feeling and perception that came with them. Know each by its own characteristic and function.', ref: 'Vism XVIII.3' },
  { title: 'Know all of it as mind', body: 'These states have one thing in common: they bend towards their object. That is why they are called nāma.', ref: 'Vism XVIII.3' },
  { title: 'Trace what supports it', body: 'Someone who sees a snake in the house follows it to its hole. In the same way, ask what this mind rests on. You find the matter of the heart, the four elements beneath it, and the other matter that depends on them.', ref: 'Vism XVIII.4' },
  { title: 'See only the two', body: 'Mind and matter, each supporting the other, and no one who owned the jhāna.', ref: 'Vism XVIII.4, 24, 32' },
];
export const turningBreath =
  'With mindfulness of breathing, first gain the five masteries in the jhāna. On emerging, see that the breath depends on body and mind. Breath and body are matter; the consciousness and its companions are mind.';
export const turningBreathRef = 'Vism VIII.222–223';
export const turningElements =
  'You may also leave the jhāna factors aside and begin from the four elements, as in the insight way. The mind then takes up that work with its concentration already strong.';
export const turningElementsRef = 'Vism XVIII.5; Vism-ṭ; coursebook, Lesson 4';

// Insight directly, step 1.
export const mindMatter = [
  ['“I am breathing in”', 'Pushing, movement, warmth at the touch point', 'Knowing the touch'],
  ['“My knee hurts”', 'Hardness, heat, pressure', 'Painful feeling, and the knowing of it'],
  ['“I hear a bird”', 'Sound, and the sensitive ear', 'Hearing; then the perception “bird”'],
  ['“I want to stand up”', 'The body stiffening and moving', 'The wish to move'],
];
export const mindMatterRef = 'Examples are practical advice, after Vism XVIII.8–11, 34';

// Insight directly, step 3.
export const momentary = [
  { title: 'Moment by moment', pali: 'khaṇika-samādhi', body: 'Attention rests on one state only as long as that state lasts, then on the next. At first this is weak and the hindrances still break in.', level: 'Weak at first' },
  { title: 'Without a gap', pali: 'nirantaraṃ', body: 'Objects change, but attention meets each in the same even way. When nothing opposes it, the mind is as unmoving as if absorbed.', level: 'Hindrances held down' },
  { title: 'Insight concentration', pali: 'vipassanā-samādhi', body: 'It now accompanies clear seeing of mind and matter. For this way, it is the purification of mind.', level: 'Works like access' },
  { title: 'Absorption of the path', pali: 'lokuttara-appanā', body: 'Full absorption comes at the noble path and fruition, with Nibbāna as object.', level: 'Supramundane' },
];
export const momentaryRef = 'Vism VIII.232; Vism-ṭ on Vism I and VIII; Vipassanā coursebook, Lesson 4';
export const momentaryNote =
  'So this way does not skip concentration. The Ṭīkā says plainly that insight does not occur without momentary concentration. What is left out is developing access or jhāna beforehand.';

export const steadyAdvice = [
  { title: 'Let the object change, not the attention', body: 'You need not hold one spot. Know what is plain now, then what is plain next, with the same evenness.' },
  { title: 'Return to matter when lost', body: 'If the mind scatters or states become vague, go back to the elements in the body. They are the easiest to find.' },
  { title: 'Know a hindrance as a state too', body: 'Desire, anger or dullness is also mind. Know it as it is. If it stays, apply its remedy.' },
  { title: 'Use a calm subject when you need it', body: 'Goodwill, recollection of the Buddha and mindfulness of death can refresh or steady you on either way.' },
];
export const steadyAdviceRef = 'Practical advice, after Vism III.57–59; XVIII.15–17';

export const insightReady = [
  { title: 'Learn', body: 'Hear and study the aggregates, sense bases, elements and dependent origination until you can explain them.' },
  { title: 'Reflect', body: 'Weigh and test what you learned against your own experience. Look behind words like “car”, “body” and “person”: what is actually there?' },
  { title: 'Develop', body: 'Standing on the first two, watch the states themselves as they occur, again and again.' },
];
export const insightReadyRef = 'Vism XIV.32; Vipassanā coursebook, Lesson 3';

export const purifications = [
  {
    n: 1,
    title: 'Purification of virtue',
    pali: 'sīla-visuddhi',
    short: 'Conduct that leaves no remorse',
    practise: ['Keep the training rules you have undertaken.', 'Guard the senses, live by honest means, and use food, clothing and shelter with reflection.'],
    see: 'The mind is glad and unburdened when you sit down.',
    ref: 'Vism I–II',
  },
  {
    n: 2,
    title: 'Purification of mind',
    pali: 'citta-visuddhi',
    short: 'Concentration free of the hindrances',
    calm: ['Develop access or absorption with a calm subject.'],
    direct: ['Sustain momentary concentration on mind and matter until the hindrances no longer break in.'],
    see: 'Attention stays with its object and the hindrances are quiet.',
    ref: 'Vism III–XIII; XVIII.1; Vism-ṭ; coursebook, Lesson 4',
  },
  {
    n: 3,
    title: 'Purification of view',
    pali: 'diṭṭhi-visuddhi',
    short: 'Only mind and matter, no person behind them',
    calm: ['Emerge and discern the jhāna factors as mind.', 'Then discern the matter that supports them.', 'Or begin from the four elements, like the other way.'],
    direct: ['Discern matter through the four elements.', 'When it is quite clear, discern the mind that knows it, through contact, feeling or consciousness.', 'If mind is unclear, go back and make matter clearer.'],
    see: 'A “chariot” is only a name for parts put together. In the same way “a being” is a name for mind and matter leaning on each other like two sheaves of reeds.',
    knowledges: ['Knowledge defining mind and matter'],
    ref: 'Vism XVIII.3–36',
  },
  {
    n: 4,
    title: 'Purification by overcoming doubt',
    pali: 'kaṅkhāvitaraṇa-visuddhi',
    short: 'Everything here has conditions',
    practise: [
      'For matter, look for its four sources: kamma, consciousness, temperature and nutriment.',
      'For mind, look for its immediate conditions: a sense door, an object, attention.',
      'See this in the present first. Then infer that it was so in the past and will be so in the future.',
    ],
    see: 'Doubts of the kind “Was I? Shall I be? What am I?” lose their ground, because no doer is found apart from the doing.',
    knowledges: ['Knowledge discerning conditions'],
    ref: 'Vism XIX.1–27',
  },
  {
    n: 5,
    title: 'Purification by knowing what is and is not the path',
    pali: 'maggāmaggañāṇadassana-visuddhi',
    short: 'The three characteristics, and not being misled by results',
    practise: [
      'Take each aggregate as a whole, in eleven ways: past, future, present, internal, external, gross, subtle, inferior, superior, far, near.',
      'Comprehend it: impermanent because it is destroyed, painful because it is fearful, not self because it has no core.',
      'If this does not become clear, sharpen the faculties: watch only the breaking up, work carefully, steadily and in suitable conditions, and do not stop halfway.',
      'Then watch the rise and fall of present states, by condition and by moment.',
      'When light, rapture or calm appear, see them too as impermanent, and go on.',
    ],
    see: 'States that were not there come to be. Having been, they vanish. They come from no store and go to none.',
    knowledges: ['Knowledge of comprehension', 'Knowledge of rise and fall (early stage)'],
    ref: 'Vism XX.2–130',
  },
  {
    n: 6,
    title: 'Purification by knowledge and vision of the way',
    pali: 'paṭipadāñāṇadassana-visuddhi',
    short: 'The insight knowledges ripen in order',
    practise: [
      'Return to rise and fall, now free of the imperfections.',
      'Let attention move from arising to ceasing as this becomes clear. The knowledges unfold from sustained seeing; you do not have to choose them.',
      'Keep to the same formations and the same three characteristics to the end.',
    ],
    see: 'The mind passes from seeing danger to a balance that neither fears nor delights.',
    ladder: [
      ['Rise and fall', 'udayabbaya', 'Arising and vanishing are plain at each moment'],
      ['Dissolution', 'bhaṅga', 'Only the breaking up stands out, of the object and of the mind that knows it'],
      ['Appearance as terror', 'bhaya', 'What always breaks up offers no safety. The knowledge itself is not afraid'],
      ['Danger', 'ādīnava', 'Formations are seen as without refuge; what does not arise is seen as safe'],
      ['Dispassion', 'nibbidā', 'No delight is taken in any kind of existence'],
      ['Desire for deliverance', 'muñcitukamyatā', 'The mind wants to be free of them all, like a fish in a net'],
      ['Reflection', 'paṭisaṅkhā', 'The three characteristics are examined again in order to be free'],
      ['Equanimity about formations', 'saṅkhārupekkhā', 'Neither terror nor delight; the mind looks on evenly'],
      ['Conformity', 'anuloma', 'The last insight, in accord with what came before and with the path to come'],
    ],
    ref: 'Vism XXI.1–136',
  },
  {
    n: 7,
    title: 'Purification by knowledge and vision',
    pali: 'ñāṇadassana-visuddhi',
    short: 'The four noble paths',
    practise: ['Nothing separate is left to do here. The work has been done by the insight that ends in conformity.', 'Change of lineage then takes Nibbāna as object, and the path follows at once.'],
    see: 'The path abandons its defilements for good. Fruition follows immediately, then reviewing.',
    knowledges: ['Change of lineage', 'Path', 'Fruition', 'Reviewing'],
    ref: 'Vism XXII.1–21',
  },
];

export const characteristics = [
  { title: 'Impermanent', pali: 'anicca', hidden: 'Continuity hides it', reveal: 'Look closely at rise and fall until the seeming flow breaks into separate events.' },
  { title: 'Painful', pali: 'dukkha', hidden: 'Changing posture hides it', reveal: 'Before you move, notice the pressure that makes you want to move.' },
  { title: 'Not self', pali: 'anattā', hidden: 'Compactness hides it', reveal: 'Separate the whole into its elements and functions. None of them obeys an owner.' },
];
export const characteristicsRef = 'Vism XXI.3–4';

export const imperfections = [
  ['Illumination', 'obhāsa'],
  ['Knowledge', 'ñāṇa'],
  ['Rapture', 'pīti'],
  ['Tranquillity', 'passaddhi'],
  ['Bliss', 'sukha'],
  ['Resolution', 'adhimokkha'],
  ['Exertion', 'paggaha'],
  ['Assurance', 'upaṭṭhāna'],
  ['Equanimity', 'upekkhā'],
  ['Attachment', 'nikanti'],
];
export const imperfectionsBody =
  'These appear in people who are practising rightly. The first nine are not unwholesome in themselves. The danger is to think “I have reached the path” and stop. The tenth, a subtle liking for the experience, is the real defilement.';
export const imperfectionsDo =
  'Say of each: “This has arisen. It is impermanent, conditioned, bound to pass. It is not mine, not I, not my self.” Then go back to rise and fall.';
export const imperfectionsCalm =
  'Calm-first meditators need special care here. Because their attainments keep the defilements from showing, some have believed they were arahants.';
export const imperfectionsRef = 'Vism XX.105–128; Paṭis II 100–102';

/* ----------------------------------------------------------- Difficulties */

export const hindrances = [
  {
    title: 'Sensual desire',
    pali: 'kāmacchanda',
    opposite: 'Renunciation',
    signs: 'Fantasies, longing for food, comfort or company, bargaining for the sitting to end',
    now: 'Know it as desire, then turn the mind from the attractive side of the object to its unattractive side.',
    daily: 'Guard the senses, eat in moderation, take up the 32 parts.',
  },
  {
    title: 'Ill will',
    pali: 'byāpāda',
    opposite: 'Non-ill will',
    signs: 'Replaying an argument, irritation with noise, with others or with yourself',
    now: 'Drop the story and wish yourself and an easy person well. Return when the heart has softened.',
    daily: 'Practise goodwill, reflect on ownership of deeds, keep patient friends.',
  },
  {
    title: 'Sloth and torpor',
    pali: 'thīna-middha',
    opposite: 'Perception of light',
    signs: 'Nodding, fog, a pleasant blankness mistaken for calm',
    now: 'Open the eyes and attend to light, stand or walk, go into the open air.',
    daily: 'Eat less at the main meal. Sit in daylight with eyes open, then closed, until the light seems the same.',
  },
  {
    title: 'Restlessness and worry',
    pali: 'uddhacca-kukkucca',
    opposite: 'Non-distraction',
    signs: 'Planning, regret, fidgeting, trying too hard',
    now: 'Relax the effort and narrow the task to one breath or one phrase.',
    daily: 'Put right what you regret, keep your precepts clear, ask about what is unclear.',
  },
  {
    title: 'Doubt',
    pali: 'vicikicchā',
    opposite: 'Defining of states',
    signs: 'Changing methods, wondering whether this can work, measuring progress',
    now: 'Ask only: “What is present now: wholesome or unwholesome, body or mind?” Then define it.',
    daily: 'Study, question your teacher, stay with one subject long enough to know it.',
  },
  {
    title: 'Ignorance',
    pali: 'avijjā',
    opposite: 'Knowledge',
    signs: 'Practising without knowing what the object is or why',
    now: 'State the instruction to yourself in one sentence. If you cannot, look it up or ask.',
    daily: 'Study a little each day and connect it to what you observe.',
  },
  {
    title: 'Boredom',
    pali: 'arati',
    opposite: 'Gladness',
    signs: 'Weariness with seclusion and with good things',
    now: 'Recollect the Buddha, or your own virtue and generosity, until the mind lifts.',
    daily: 'Be glad at the good you and others do. Spend time with people who love the practice.',
  },
];
export const hindrancesRef = 'Opposites: Paṭis I 162–163. Remedies: Vism IV.51–63, the commentary to the Satipaṭṭhāna Sutta, and the Vipassanā coursebook, Lesson 4';

export const obstacles = [
  {
    title: 'Following and wanting the breath',
    items: [
      ['Following the in-breath through its beginning, middle and end', 'The mind is distracted inwardly'],
      ['Following the out-breath through its beginning, middle and end', 'The mind is distracted outwardly'],
      ['Longing for the in-breath', 'Craving for it'],
      ['Longing for the out-breath', 'Craving for it'],
      ['Troubled by the in-breath', 'Infatuated with getting the out-breath'],
      ['Troubled by the out-breath', 'Infatuated with getting the in-breath'],
    ],
    remedy: 'Keep mindfulness at the touch point. Let each breath come and go by itself.',
  },
  {
    title: 'Wavering between objects',
    items: [
      ['Attending to the sign', 'Wavering at the in-breath'],
      ['Attending to the in-breath', 'Wavering at the sign'],
      ['Attending to the sign', 'Wavering at the out-breath'],
      ['Attending to the out-breath', 'Wavering at the sign'],
      ['Attending to the in-breath', 'Wavering at the out-breath'],
      ['Attending to the out-breath', 'Wavering at the in-breath'],
    ],
    remedy: 'The three are not the object of one single moment of mind. Know the one that is present, without reaching for another.',
  },
  {
    title: 'A mind out of balance',
    items: [
      ['Running after the past', 'Set that aside and gather the mind in one place'],
      ['Looking forward to the future', 'Set that aside and resolve the mind on just this'],
      ['Slack', 'Uplift it and abandon idleness'],
      ['Over-exerted', 'Restrain it and abandon restlessness'],
      ['Leaning toward', 'Know it clearly and abandon lust'],
      ['Leaning away', 'Know it clearly and abandon ill will'],
    ],
    remedy: 'A mind purified in these six ways becomes bright and unified.',
  },
];
export const obstaclesRef = 'Paṭis I 163–167';

export const faqs = [
  {
    q: 'Do I need jhāna before I practise insight?',
    a: 'Not on the insight way. The Ṭīkā says that the noble path is never reached without access or absorption by a calm-first meditator, and never without momentary concentration by the other. Each needs its own kind of concentration, and both need insight.',
    ref: 'Vism-ṭ on Vism I; Vipassanā coursebook, Lesson 4',
  },
  {
    q: 'I saw a light. Is it the sign?',
    a: 'On the insight way, do not look for a sign: know the light as one more state that passes. In calm practice, perhaps it is, perhaps not. When a student reports a sign, one school of reciters has the teacher neither confirm nor deny it, so that the student neither stops short nor loses heart. All agree on the advice: “Go on giving it attention again and again.” Do not examine it or try to bring it back.',
    ref: 'Vism VIII.218–221; XX.107, 126–128',
  },
  {
    q: 'There is pain. Should I move?',
    a: 'A comfortable posture supports tranquillity, so sensible adjustment is no failure. Notice the wish to move first, then move mindfully. Stop if the pain is sharp or stays after sitting.',
    ref: 'Vism IV.41, 60; XXI.4',
  },
  {
    q: 'I have practised for months and nothing happens',
    a: 'Check in this order: conduct, food, company, place, then the balance of effort. Two opposite errors are common: forcing (“I shall soon reach absorption”) and giving up. A skilled bee reaches the blossom by flying neither too fast nor too slowly.',
    ref: 'Vism IV.34–41, 66–72',
  },
  {
    q: 'I feel fear, or insight is becoming unpleasant',
    a: 'Do not decide by yourself that it is an insight knowledge. The knowledge called “terror” is not itself afraid; it only sees that formations are not safe. If you are frightened, return to goodwill or recollection of the Buddha, and speak with your teacher.',
    ref: 'Vism XXI.32',
  },
  {
    q: 'Have I reached jhāna, or a stage of insight?',
    a: 'Be slow to conclude. The Visuddhimagga warns that even good meditators mistake light, rapture and calm for the path. Describe what happened to a competent teacher in plain words, without naming an attainment.',
    ref: 'Vism XX.105–128',
  },
  {
    q: 'When should I stop and get help?',
    a: 'If you lose sleep for several nights, feel detached from reality, or have thoughts of harming yourself, stop intensive practice. Contact a doctor or someone you trust as well as your teacher. Illness is to be treated; caring for it is not a failure of practice.',
    ref: 'Practical advice; on illness, Vism III.50',
  },
];

/* ------------------------------------------------------------------ Learn */

export const sources = [
  { title: 'Visuddhimagga', by: 'Bhadantācariya Buddhaghosa', note: 'The main source. Cited by chapter and paragraph, as numbered in Bhikkhu Ñāṇamoli’s translation, The Path of Purification.' },
  { title: 'Visuddhimagga Mahāṭīkā (Paramatthamañjūsā)', by: 'Bhadantācariya Dhammapāla', note: 'Used on momentary concentration, the two vehicles, and moving from names to characteristics.' },
  { title: 'Paṭisambhidāmagga', by: 'Attributed to the Venerable Sāriputta', note: 'Used on breathing, the eighteen obstacles, the five masteries and the insight knowledges.' },
  { title: 'Samatha coursebooks', by: 'International Institute of Theravada', note: 'Semesters 5 to 8: kasiṇa, jhāna, immaterial states, foulness and the recollections.' },
  { title: 'Vipassanā coursebooks', by: 'International Institute of Theravada', note: 'Semester 9: the ground of insight, learning and reflection, momentary concentration, the two vehicles.' },
];
