import type { ImageAsset, LinkAsset } from './types'
import type { IconName } from '../components/ui/Icon'

export const iw = {
  logo: { src: '', alt: 'IronWise logo' } as ImageAsset,
  banner: { src: '', alt: 'IronWise health awareness banner' } as ImageAsset,

  /* ---------------- 10. Hero / Introduction ---------------- */
  hero: {
    tagline: 'Understand Iron. Recognise Anaemia. Empower Every Girl.',
    subtitle:
      'Scaling Anaemia Awareness for Adolescent Girls Through a Digital Hub, Peer Ambassadors and Measured Impact.',
  },
  intro: [
    'IronWise is a student-led public health initiative designed to make anaemia awareness more accessible, understandable, and sustainable for adolescent girls.',
    'After conducting anaemia-awareness sessions across different schools and reaching more than 2,000 adolescent girls over two years, I recognised the limitations of one-time awareness sessions.',
    'IronWise aims to transform these experiences into a permanent bilingual digital resource, supported by peer ambassadors, educational tools, and measurable learning outcomes.',
  ],
  previousSessionPhotos: [
    { src: '', alt: 'Previous anaemia-awareness session (1)' },
    { src: '', alt: 'Previous anaemia-awareness session (2)' },
    { src: '', alt: 'Previous anaemia-awareness session (3)' },
  ] as ImageAsset[],

  /* ---------------- 11. Problem ---------------- */
  problem: {
    heading: 'Why IronWise Matters',
    paragraphs: [
      'Anaemia occurs when the body does not have enough healthy red blood cells or haemoglobin to carry sufficient oxygen to its tissues.',
      'Iron is essential for haemoglobin production. Without enough iron, the body cannot make enough haemoglobin, and less oxygen reaches the muscles, brain and organs.',
      'Adolescent girls are particularly vulnerable because of growth requirements, menstruation, dietary patterns, and inadequate iron intake.',
    ],
    stat: {
      figure: '6 in 10',
      text: 'Nearly 6 in 10 Indian adolescent girls are anaemic.',
      source: 'Source: National Family Health Survey (NFHS-5), Government of India.',
    },
    symptoms: [
      { label: 'Fatigue', icon: 'battery' },
      { label: 'Breathlessness', icon: 'lungs' },
      { label: 'Pale skin', icon: 'hand' },
      { label: 'Headaches', icon: 'head' },
      { label: 'Poor concentration', icon: 'focus' },
      { label: 'Frequent illness', icon: 'shield' },
    ] as { label: string; icon: IconName }[],
    disclaimer:
      'IronWise is an educational awareness initiative, not a medical diagnosis or treatment service. Anyone concerned about anaemia should consult a qualified doctor or health worker.',
  },

  /* ---------------- 12. Understanding Iron & Anaemia ---------------- */
  learn: {
    heading: 'Understanding Iron & Anaemia',
    topics: [
      { q: 'What is iron?', a: 'Iron is a mineral the body needs to make haemoglobin. We get it from food, and the body cannot produce it on its own.' },
      { q: 'What is haemoglobin?', a: 'Haemoglobin is an iron-containing protein inside red blood cells. It picks up oxygen and gives red blood cells their colour.' },
      { q: 'How does oxygen travel through the body?', a: 'In the lungs, oxygen binds to haemoglobin. Red blood cells carry it through the bloodstream and release it to tissues that need energy.' },
      { q: 'Why are adolescent girls at higher risk?', a: 'Rapid growth increases iron needs, menstruation causes regular iron loss, and diets are often low in iron or include habits that reduce absorption.' },
      { q: 'Common symptoms of anaemia', a: 'Tiredness, breathlessness, pale skin, headaches, difficulty concentrating and getting ill often. Symptoms can be mild and easy to overlook.' },
      { q: 'When should someone seek testing?', a: 'If symptoms persist, or if a doctor or school health worker recommends it. A simple blood test measures haemoglobin; only a health professional can diagnose anaemia.' },
    ],
    foods: {
      rich: {
        title: 'Iron-rich foods',
        items: ['Green leafy vegetables', 'Pulses and legumes', 'Beans', 'Iron-rich affordable local foods'],
      },
      boost: {
        title: 'Improving iron absorption',
        items: ['Vitamin C-rich foods eaten with meals'],
      },
      reduce: {
        title: 'Factors that can reduce absorption',
        items: ['Tea and coffee consumed with meals'],
      },
    },
  },

  /* ---------------- 13. Digital Hub ---------------- */
  hub: {
    heading: 'Making Health Knowledge Accessible',
    text: 'The IronWise Digital Hub is a proposed bilingual (English and Hindi) educational website: a permanent, free resource that girls, teachers and families can return to long after an awareness session ends.',
    modules: [
      { n: 1, title: 'Understanding Iron and Haemoglobin', titleHi: 'आयरन और हीमोग्लोबिन को समझना', summary: 'What iron does, what haemoglobin is, and how oxygen travels.', href: '' },
      { n: 2, title: 'Recognising Anaemia Symptoms', titleHi: 'एनीमिया के लक्षण पहचानना', summary: 'Everyday signs that may point to low haemoglobin.', href: '' },
      { n: 3, title: 'Affordable Iron-Rich Diet', titleHi: 'किफ़ायती आयरन युक्त आहार', summary: 'Local, low-cost foods that support healthy iron levels.', href: '' },
      { n: 4, title: 'Vitamin C and Iron Absorption', titleHi: 'विटामिन C और आयरन का अवशोषण', summary: 'Simple food pairings that help the body absorb iron.', href: '' },
      { n: 5, title: "Understanding Tea and Coffee's Effect on Iron Absorption", titleHi: 'चाय और कॉफ़ी का आयरन अवशोषण पर प्रभाव', summary: 'Why timing tea and coffee away from meals matters.', href: '' },
      { n: 6, title: 'Where to Get Tested and Seek Help', titleHi: 'जाँच कहाँ कराएँ और मदद कहाँ लें', summary: 'How and where to get a haemoglobin test and advice.', href: '' },
    ] as { n: number; title: string; titleHi: string; summary: string; href: string }[],
  },

  /* ---------------- 14. Ambassadors ---------------- */
  ambassadors: {
    heading: 'Knowledge Shared by Students',
    text: 'Girls often find it easier to ask a peer about health than an adult. IronWise aims to create and train 8–10 student Iron Ambassadors who can conduct awareness sessions in their respective schools, so knowledge keeps spreading long after a single visit.',
    journey: [
      { title: 'Learn about anaemia', text: 'Build a clear foundation in iron, haemoglobin and anaemia.' },
      { title: 'Complete the training toolkit', text: 'Work through the IronWise session guide and resources.' },
      { title: 'Conduct awareness sessions', text: 'Lead sessions for peers in their own schools.' },
      { title: 'Encourage questions', text: 'Create safe spaces for open questions and discussion.' },
      { title: 'Share resources', text: 'Point peers to the bilingual Digital Hub and materials.' },
    ],
    photos: [{ src: '', alt: 'Iron Ambassador photographs' }] as ImageAsset[],
    certificates: [{ src: '', alt: 'Iron Ambassador training certificates' }] as ImageAsset[],
  },

  /* ---------------- 15. Toolkit ---------------- */
  toolkit: [
    { title: 'Awareness presentation', text: 'Slide deck for school sessions.', icon: 'slides', file: { label: 'Download', href: '' } },
    { title: 'Educational posters', text: 'Printable posters in English and Hindi.', icon: 'poster', file: { label: 'Download', href: '' } },
    { title: 'Iron-rich food chart', text: 'Affordable local foods at a glance.', icon: 'leaf', file: { label: 'Download', href: '' } },
    { title: 'Knowledge quiz', text: 'Pre- and post-session questionnaire.', icon: 'quiz', file: { label: 'Download', href: '' } },
    { title: 'Session guide', text: 'Step-by-step guide for ambassadors.', icon: 'book', file: { label: 'Download', href: '' } },
    { title: 'Frequently asked questions', text: 'Clear answers to common questions.', icon: 'question', file: { label: 'Download', href: '' } },
  ] as { title: string; text: string; icon: IconName; file: LinkAsset }[],

  /* ---------------- 16. Impact ---------------- */
  impact: {
    heading: 'From Awareness to Measurable Understanding',
    previous: [
      'More than 2,000 adolescent girls reached through awareness sessions over two years.',
      'School-based engagement.',
      'Experience identifying common knowledge gaps.',
    ],
    planned: [
      'Develop a bilingual digital awareness hub.',
      'Train 8–10 Iron Ambassadors.',
      'Conduct pre-session and post-session knowledge surveys.',
      'Measure changes in understanding.',
      'Publish a short impact report.',
      'Expand reach beyond the existing 2,000+ girls.',
    ],
    /**
     * IronWise-phase metrics. Set `value` when an outcome has actually been measured.
     * Empty value shows "To be updated as the project progresses".
     */
    metrics: [
      { label: 'Girls reached', value: '', note: 'Through IronWise (in addition to 2,000+ previously)' },
      { label: 'Schools engaged', value: '', note: '' },
      { label: 'Ambassadors trained', value: '', note: 'Target: 8–10' },
      { label: 'Sessions conducted', value: '', note: '' },
      { label: 'Improvement in survey scores', value: '', note: 'Pre- vs post-session' },
    ],
    report: { label: 'Impact report', href: '' } as LinkAsset,
  },

  /* ---------------- 17. Gallery ---------------- */
  gallery: [
    { src: '', alt: 'Previous awareness sessions' },
    { src: '', alt: 'School activities' },
    { src: '', alt: 'Educational presentations' },
    { src: '', alt: 'Posters and learning resources' },
    { src: '', alt: 'Iron Ambassador training' },
    { src: '', alt: 'Community engagement' },
  ] as ImageAsset[],

  /* ---------------- 18. Founder ---------------- */
  founder: {
    photo: { src: '', alt: 'Mahira Sharma, founder of IronWise' } as ImageAsset,
    text: 'Mahira Sharma is a high-school student interested in biochemistry, biomedical science, and public health. Her experience conducting anaemia-awareness sessions motivated her to develop IronWise as a more accessible and scalable educational initiative.',
  },
}
