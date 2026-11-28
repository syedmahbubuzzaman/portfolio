// Skills grouped by what they are for, in everyday language, deliberately without
// ratings. `tools` get a logo from public/images/skills/<logo>.svg; `also` lists
// the rest as text. `proof` links to work on this site that used the group.
export const skillGroups = [
  {
    id: 'backend',
    icon: 'server',
    title: 'The engine behind an app',
    summary: 'The part you never see: it receives requests, applies the rules and sends back answers.',
    tools: [
      { name: 'C#', logo: 'csharp' },
      { name: '.NET', logo: 'dotnetcore' },
      { name: 'Python', logo: 'python' },
      { name: 'FastAPI', logo: 'fastapi' },
    ],
    also: [
      '.NET 6', '.NET Core', 'ASP.NET Core', 'ASP.NET', 'Entity Framework', 'REST APIs',
      'API development', 'Microservices', 'Object-oriented programming',
    ],
    proof: [
      { label: 'Work experience', section: 'experience' },
      { label: 'RAG Application', project: 'rag-application' },
    ],
  },
  {
    id: 'databases',
    icon: 'database',
    title: 'Storing and finding data',
    summary: 'Keeping records organised, and making slow searches fast.',
    tools: [
      { name: 'SQL Server', logo: 'sqlserver' },
      { name: 'PostgreSQL', logo: 'postgresql' },
      { name: 'MySQL', logo: 'mysql' },
      { name: 'SQLite', logo: 'sqlite' },
    ],
    also: ['SQL', 'Query optimisation', 'Indexing'],
    proof: [{ label: 'Work experience', section: 'experience' }],
  },
  {
    id: 'frontend',
    icon: 'screen',
    title: 'Screens people use',
    summary: 'The pages, buttons and forms that people see and click.',
    tools: [
      { name: 'JavaScript', logo: 'javascript' },
      { name: 'TypeScript', logo: 'typescript' },
      { name: 'React', logo: 'react' },
      { name: 'Angular', logo: 'angular' },
      { name: 'HTML', logo: 'html5' },
      { name: 'CSS', logo: 'css3' },
      { name: 'SCSS', logo: 'sass' },
    ],
    also: ['Razor Pages'],
    proof: [],
  },
  {
    id: 'data',
    icon: 'chart',
    title: 'Learning from data',
    summary: 'Teaching a computer to spot patterns, such as telling spam apart from real messages.',
    tools: [
      { name: 'TensorFlow', logo: 'tensorflow' },
      { name: 'Keras', logo: 'keras' },
      { name: 'PyTorch', logo: 'pytorch' },
      { name: 'scikit-learn', logo: 'scikitlearn' },
      { name: 'pandas', logo: 'pandas' },
      { name: 'NumPy', logo: 'numpy' },
      { name: 'Matplotlib', logo: 'matplotlib' },
      { name: 'Jupyter', logo: 'jupyter' },
    ],
    also: ['Natural language processing', 'Data mining', 'Data visualisation', 'FAISS', 'PyCaret'],
    proof: [
      { label: 'Spam Detection', project: 'spam-detection' },
      { label: 'Research', section: 'research' },
    ],
  },
  {
    id: 'delivery',
    icon: 'ship',
    title: 'Shipping it reliably',
    summary: 'Tracking every change, checking the work and releasing it safely.',
    tools: [
      { name: 'Git', logo: 'git' },
      { name: 'GitLab', logo: 'gitlab' },
      { name: 'Docker', logo: 'docker' },
      { name: 'Azure', logo: 'azure' },
    ],
    also: ['CI/CD', 'Unit testing', 'Code reviews', 'Debugging', 'Logging', 'Error handling', 'Agile / Scrum'],
    proof: [{ label: 'Work experience', section: 'experience' }],
  },
  {
    id: 'hardware',
    icon: 'chip',
    title: 'Devices and augmented reality',
    summary: 'Software that reacts to the real world, from a self-steering robot to a banknote that comes alive.',
    tools: [
      { name: 'Arduino', logo: 'arduino' },
      { name: 'Unity', logo: 'unity' },
    ],
    also: ['Vuforia'],
    proof: [
      { label: 'Line-Following Robot', project: 'line-following-robot' },
      { label: 'AR banknote', project: 'ar-banknote' },
    ],
  },
];
