// Personal information. Every statement here comes from the CV or the
// GitHub repositories; see CONTENT_TODO.md before adding anything new.
export const profile = {
  name: 'Syed Mahbubuz Zaman',
  givenNames: 'Syed Mahbubuz',
  familyName: 'Zaman',
  role: 'Software Engineer',
  headline:
    'I build backend software: REST APIs, microservices and the SQL underneath them, mostly in C# and ASP.NET Core. Before that, I researched how neural networks read text.',
  description:
    'Syed Mahbubuz Zaman is a software engineer working with C#, ASP.NET Core and SQL, with two IEEE conference papers on text classification.',
  siteUrl: 'https://syedmahbubuzzaman.github.io/portfolio/',
  location: 'Toronto, Canada',
  resumeFile: 'resume.pdf',
  resumeDownloadName: 'Syed-Mahbubuz-Zaman-Resume.pdf',
  portrait: {
    src: 'images/portrait-956.webp',
    srcSet: [
      ['images/portrait-480.webp', 480],
      ['images/portrait-720.webp', 720],
      ['images/portrait-956.webp', 956],
    ],
    width: 956,
    height: 960,
    alt: 'Syed Mahbubuz Zaman, wearing glasses and a striped polo shirt, seated in front of a block wall',
  },
  facts: [
    ['focus', 'backend · APIs · databases'],
    ['stack', 'C# · ASP.NET Core · SQL'],
    ['study', 'M.Eng. Concordia · B.Sc. BRACU'],
    ['based', 'Toronto, Canada'],
    ['papers', '2 × IEEE conference, 2021'],
  ],
};

export const about = {
  statement: 'I build backend software, and I like finding the slow part.',
  story:
    'Computers caught my interest when I was seven or eight. That led to computer science at BRAC University in Dhaka, enterprise backend work, and a master’s degree at Concordia University in Montreal. I am now based in Toronto and open to software engineering roles.',
  strengths: [
    {
      icon: 'server',
      title: 'Backend',
      body: 'REST APIs and microservices, with query tuning, indexing and logging that makes problems traceable.',
      tools: ['C#', 'ASP.NET Core', 'SQL Server'],
    },
    {
      icon: 'chart',
      title: 'Data and machine learning',
      body: 'Two IEEE conference papers on text classification, plus work with retrieval and dimensionality reduction.',
      tools: ['Python', 'TensorFlow', 'scikit-learn'],
    },
    {
      icon: 'chip',
      title: 'Hardware',
      body: 'A motion-sensing street light, a footstep power generator and a line-following robot.',
      tools: ['Arduino', 'Sensors', 'Bluetooth'],
    },
  ],
  interests: ['Cycling', 'Jogging', 'Hiking', 'Reading', 'Suspense thrillers', 'Documentaries'],
};

export const education = [
  {
    degree: 'Master of Engineering, Quality Systems Engineering',
    school: 'Concordia University',
    place: 'Montreal, Canada',
    period: '2023 – 2025',
    url: 'https://www.concordia.ca/',
  },
  {
    degree: 'B.Sc. in Computer Science',
    school: 'BRAC University',
    place: 'Dhaka, Bangladesh',
    period: '2016 – 2021',
    url: 'https://www.bracu.ac.bd/',
  },
  {
    degree: 'Higher Secondary Certificate',
    school: 'Notre Dame College',
    place: 'Dhaka, Bangladesh',
    period: '2015',
    url: 'https://ndc.edu.bd/',
  },
  {
    degree: 'Secondary School Certificate',
    school: 'Milestone College',
    place: 'Dhaka, Bangladesh',
    period: '2013',
    url: 'https://www.milestonecollege.com/',
  },
];

export const recognition = [
  {
    year: '2019',
    title: 'First prize, project showcase',
    detail: 'International Conference on Energy and Power Engineering (ICEPE), for Smart Street Light.',
  },
  {
    year: '2021',
    title: 'IELTS 8.0 / 9',
    detail: 'British Council English language proficiency test.',
  },
];
