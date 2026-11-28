// Publication status was checked against the DOI records (Crossref).
// Allowed statuses: 'Published', 'Accepted', 'Submitted', 'In progress',
// 'Undergraduate thesis'.
export const selfAuthor = 'Syed Mahbubuz Zaman';

export const interests = ['Deep neural networks', 'Machine learning', 'Computer vision', 'Artificial intelligence'];

export const research = [
  {
    id: 'csde-2021',
    type: 'Conference paper',
    status: 'Published',
    title: 'A Comparative Analysis of Optimizers in Recurrent Neural Networks for Text Classification',
    venue: '2021 IEEE Asia-Pacific Conference on Computer Science and Data Engineering (CSDE)',
    place: 'Brisbane, Australia',
    date: '8–10 December 2021',
    year: '2021',
    pages: '1–6',
    authors: [selfAuthor, 'Md. Mohidul Hasan', 'Redwan Islam Sakline', 'Dipto Das', 'Md. Ashraful Alam'],
    overview:
      'Benchmarks ten optimisers on three recurrent models (Bi-GRU, Bi-LSTM and BRNN) across three spam email datasets. Adaptive methods such as RMSprop, Adam and Nadam, at default settings, came out ahead across datasets and architectures.',
    doi: '10.1109/CSDE53843.2021.9718394',
    url: 'https://doi.org/10.1109/CSDE53843.2021.9718394',
  },
  {
    id: 'soli-2021',
    type: 'Conference paper',
    status: 'Published',
    title:
      'An Analysis of Machine Learning Algorithms and Deep Neural Networks for Email Spam Classification using Natural Language Processing',
    venue: '2021 IEEE International Conference on Service Operations and Logistics, and Informatics (SOLI)',
    place: 'Singapore',
    date: '11–12 December 2021',
    year: '2021',
    pages: '1–6',
    authors: ['Md. Mohidul Hasan', selfAuthor, 'Md. Asif Talukdar', 'Ayesha Siddika', 'Md. Golam Rabiul Alam'],
    overview:
      'Compares traditional classifiers, with XGBoost strongest among them, and contrasts deep models using pretrained GloVe embeddings with ones using a trained Keras embedding. The GloVe-based models performed slightly better.',
    doi: '10.1109/SOLI54607.2021.9672398',
    url: 'https://doi.org/10.1109/SOLI54607.2021.9672398',
  },
  {
    id: 'thesis-2021',
    type: 'Thesis',
    status: 'Undergraduate thesis',
    title:
      'Dynamic spam detection system and most relevant features identification using random weight network',
    venue: 'BRAC University',
    place: 'Dhaka, Bangladesh',
    date: 'January 2021',
    year: '2021',
    overview:
      'Final-year work on neural approaches to spam classification using the Enron email dataset.',
    url: 'http://dspace.bracu.ac.bd/xmlui/handle/10361/15427',
    linkLabel: 'University repository',
  },
];
