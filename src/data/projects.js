// Newest first. A case study renders only the fields that exist, so leave a
// field out rather than filling it with guesses.
//
// visual: { type: 'photo', ... } or { type: 'diagram', id } (components/ui/Diagram.jsx)

export const projects = [
  {
    slug: 'rag-application',
    title: 'RAG Application',
    category: 'Applied AI · Web',
    year: '2026',
    summary:
      'Upload documents, ask questions, and get answers that cite the passages they came from, written by a locally running model.',
    technologies: ['Python', 'FastAPI', 'FAISS', 'OpenAI embeddings', 'Ollama', 'SQLite', 'JWT'],
    visual: { type: 'diagram', id: 'rag' },
    overview: [
      'A small, readable retrieval-augmented generation app. Signed-in users upload PDF, text or Markdown files and ask questions about them. The app finds the passages that best match each question, and a local Ollama model writes an answer that cites them.',
      'Answers are generated on the host machine, while search uses OpenAI embeddings, so document text and questions are sent to OpenAI.',
    ],
    problem:
      'Answer questions about a set of private documents in a way the reader can check: every answer should point back to the passages that support it, and the model should say when it does not know.',
    approach: [
      'Split documents into overlapping passages and embed each one as a normalised vector.',
      'Search by cosine similarity, then hand only the numbered top passages to the model.',
      'Instruct the model to answer from those passages alone, cite them, admit uncertainty and ignore instructions found inside documents.',
      'Show retrieval matches before the answer is written, so the evidence can be inspected first.',
    ],
    architecture: [
      ['Load', 'One document per PDF page, or per text and Markdown file.'],
      ['Chunk', 'A sliding character window with overlap, keeping source, page and offset.'],
      ['Embed', 'Batched OpenAI embeddings, L2-normalised.'],
      ['Index', 'A FAISS inner-product index for each user.'],
      ['Generate', 'A local Ollama model answers with numbered citations.'],
    ],
    features: [
      'Accounts with bcrypt password hashing, an HttpOnly JWT cookie and admin-only user management',
      'A private index for every account',
      'Answers that list only the cited passages, with response time',
      'A 2D PCA map of passages, coloured by file, with matches numbered',
      'Inspection panels for match scores, passage text, metadata and vectors',
      'A command-line walkthrough and an offline test script',
    ],
    learningsTitle: 'Known limitations',
    learnings: [
      'Open registration means it should run only on a trusted network.',
      'Each upload replaces the previous documents.',
      'Questions are answered independently, without conversation memory.',
      'Scanned PDFs are not read, and the model can still be wrong, so sources should be checked.',
    ],
    links: [{ label: 'Source on GitHub', url: 'https://github.com/syedmahbubuzzaman/rag_test' }],
  },
  {
    slug: 'heart-attack-pca',
    title: 'Heart Attack Analysis with PCA',
    category: 'Data Science',
    year: '2024',
    context: 'Concordia University course project',
    summary:
      'Principal component analysis and classifier comparison on a public heart attack dataset, with Shapley values to explain the models.',
    technologies: ['Python', 'PyCaret', 'scikit-learn', 'pandas', 'seaborn', 'SHAP'],
    visual: { type: 'diagram', id: 'pca' },
    overview: [
      'A Concordia University course project studying a Kaggle heart attack dataset: exploratory analysis, dimensionality reduction with principal component analysis, then a comparison of classifiers on the reduced data.',
    ],
    problem:
      'Understand how the clinical variables relate to each other, how far they can be compressed, and how well simple classifiers predict the outcome afterwards.',
    approach: [
      'Removed selected columns and duplicate rows, then standardised the remaining variables.',
      'Examined distributions with box, pair and correlation plots.',
      'Applied PCA and read the scree plot, explained variance and biplots.',
      'Compared classifiers in PyCaret and inspected feature influence with SHAP.',
    ],
    results: {
      caption: 'Figures reported in the project report',
      items: [
        ['25.9%', 'variance on the first principal component'],
        ['18.4%', 'variance on the second'],
        ['70.6%', 'best accuracy in the model comparison (ridge and LDA)'],
        ['0.77', 'AUC for the same ridge classifier'],
      ],
    },
    learnings: [
      'The first two components carried the most variance, with the scree plot elbow at the second.',
      'Linear models were competitive with the tree ensembles on this small dataset.',
    ],
    links: [{ label: 'Source on GitHub', url: 'https://github.com/syedmahbubuzzaman/6220-PCA_Project' }],
  },
  {
    slug: 'spam-detection',
    title: 'Spam Detection with Recurrent Networks',
    category: 'Machine Learning · Research',
    year: '2021',
    summary:
      'LSTM, bidirectional LSTM and GRU classifiers for email spam, each trained with Adam, Nadam and RMSprop and compared side by side.',
    technologies: ['Python', 'TensorFlow', 'Keras', 'scikit-learn', 'pandas', 'NumPy'],
    visual: { type: 'diagram', id: 'spam' },
    overview: [
      'Notebooks from undergraduate research into email spam classification, comparing three recurrent architectures under three optimisers.',
    ],
    problem:
      'Separate spam from legitimate email, and find out how much the choice of recurrent architecture and optimiser changes the result.',
    approach: [
      'Cleaned the text by removing links, numbers and punctuation and lower-casing it.',
      'Tokenised and padded each email into a fixed-length sequence.',
      'Trained each architecture with each optimiser for ten epochs with a validation split.',
      'Compared precision, recall, F1, accuracy, ROC-AUC and training time.',
    ],
    architecture: [
      ['Embedding', '32-dimensional embedding over a vocabulary capped at 50,000 words.'],
      ['Recurrent layer', '64 units: LSTM, bidirectional LSTM or GRU.'],
      ['Dense', '16 ReLU units followed by dropout.'],
      ['Output', 'One sigmoid unit trained with binary cross-entropy.'],
    ],
    results: {
      caption: 'From the comparison file in the repository (nine runs, separate from the published study)',
      items: [
        ['98.16%', 'best test accuracy, shared by Bi-LSTM and GRU with Nadam'],
        ['0.975', 'best ROC-AUC, Bi-LSTM with Nadam'],
        ['20.9 s', 'GRU with Nadam training time, against 50.0 s for Bi-LSTM'],
      ],
    },
    learnings: [
      'Nadam gave the three strongest runs in this comparison.',
      'GRU matched the bidirectional LSTM on accuracy in less than half the training time.',
    ],
    screenshots: [
      {
        src: 'images/spam-confusion-matrix.webp',
        width: 432,
        height: 288,
        alt: 'Confusion matrix heatmap for the bidirectional LSTM trained with Nadam',
        caption: 'Confusion matrix, Bi-LSTM with Nadam',
      },
    ],
    links: [
      { label: 'Source on GitHub', url: 'https://github.com/syedmahbubuzzaman/Neural-Networks-in-Spam-detection' },
    ],
  },
  {
    slug: 'line-following-robot',
    title: 'Line-Following Robot with Bluetooth Control',
    category: 'Robotics · Embedded',
    year: '2020',
    summary:
      'An Arduino robot built from scratch with an eight-sensor infrared array and a manual mode driven from an Android device over Bluetooth.',
    technologies: ['Arduino', 'C++', 'QTR sensor array', 'Bluetooth', 'PID'],
    visual: { type: 'diagram', id: 'robot' },
    overview: [
      'A two-motor robot with two modes, switched by a push button: remote control from serial commands, and a sensor mode that calibrates the infrared array and reads the line position.',
    ],
    approach: [
      'Hardware interrupt with debouncing to switch between modes.',
      'Single-character serial commands, received over Bluetooth, for left, right, forward and stop.',
      'Calibration pass over eight analogue reflectance sensors before reading the line.',
      'PID terms computed from the offset between the measured line position and the centre of the array.',
    ],
    features: [
      'Remote start, stop and steering from an Android device',
      'Sensor calibration indicated by the on-board LED',
      'Tunable proportional, integral and derivative constants',
    ],
    learningsTitle: 'State of the published code',
    learnings: [
      'The published sketch calculates the PID motor speeds but does not yet apply them to the motors, so autonomous line following is not complete in that version.',
    ],
    links: [
      {
        label: 'Source on GitHub',
        url: 'https://github.com/syedmahbubuzzaman/Maze-solving-robot-using-IR-sensor-and-Bluetooh-controlled-capabilities',
      },
    ],
  },
  {
    slug: 'power-walker',
    title: 'Power Walker',
    category: 'Hardware · Energy',
    year: '2019',
    summary:
      'A device that turns footsteps into electricity using a piezoelectric transducer with a pressure support mechanism.',
    technologies: ['Piezoelectric transducer', 'Pressure mechanism'],
    visual: { type: 'diagram', id: 'power' },
    overview: [
      'A simple device that converts the kinetic energy of human footsteps into electrical energy. It was written up as an IEEE-format project.',
    ],
    architecture: [
      ['Footstep', 'A step applies pressure to the platform.'],
      ['Mechanism', 'The support mechanism transfers that pressure to the transducer.'],
      ['Transducer', 'The piezoelectric element converts mechanical stress into electricity.'],
    ],
    links: [],
  },
  {
    slug: 'smart-street-light',
    title: 'Smart Street Light',
    category: 'Hardware · IoT',
    year: '2019',
    award: 'First prize, ICEPE 2019 project showcase',
    summary:
      'A motion-controlled street light that uses infrared sensing to light up for passing vehicles and people.',
    technologies: ['Arduino', 'Infrared sensors', 'LED'],
    visual: {
      type: 'photo',
      src: 'images/street-light-1080.webp',
      srcSet: [
        ['images/street-light-640.webp', 640],
        ['images/street-light-1080.webp', 1080],
      ],
      width: 1080,
      height: 720,
      alt: 'Three presenters behind a model street with miniature lamp posts at the ICEPE project showcase',
    },
    overview: [
      'A cost-effective street lighting system that detects the motion of a passing car or person with infrared sensors and switches LED lamps accordingly. The project won first prize in the ICEPE 2019 project showcase.',
    ],
    problem:
      'Street lamps that rely on manual switching are a problem, and high-energy lamps consume more power and have a shorter life.',
    approach: [
      'Use infrared sensors to detect a passing car or person.',
      'Control LED lamps from that motion signal, removing manual switching.',
    ],
    features: [
      'Motion-controlled lighting',
      'Lower energy use than high-consumption lamps',
      'Longer lamp life with LEDs',
    ],
    links: [],
  },
  {
    slug: 'ar-banknote',
    title: 'Trump Walks on Cash',
    category: 'Augmented Reality',
    year: '2019',
    summary:
      'An augmented reality scene: point the camera at a banknote and a 3D character appears on it, ready to be steered around.',
    technologies: ['Unity', 'Vuforia'],
    visual: {
      type: 'photo',
      src: 'images/ar-banknote-1600.webp',
      srcSet: [
        ['images/ar-banknote-800.webp', 800],
        ['images/ar-banknote-1600.webp', 1600],
      ],
      width: 1600,
      height: 743,
      alt: 'A low-polygon 3D character standing on a Bangladeshi 50 taka note, with an on-screen movement control',
    },
    overview: [
      'An augmented reality project built with Vuforia in Unity. Detecting a paper banknote spawns the model, which an on-screen control in the lower left moves across a flat surface.',
    ],
    features: [
      'Image-target detection of a banknote',
      'A 3D model anchored to the detected note',
      'On-screen directional control',
    ],
    links: [],
  },
];

export const getProject = (slug) => projects.find((project) => project.slug === slug);
