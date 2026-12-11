// All of the site's content lives here, so updating the page means editing
// this file only. Image paths are relative to the /public folder.

export const profile = {
  name: 'Marco Arellano',
  tagline: 'Finance · Real Estate · Law',
  summary:
    'Finance graduate from Cal Poly Pomona with a background in business administration, portfolio analysis and Python-driven financial research.',
  about: [
    'Hi! My name is Marco, and I am a finance graduate from Cal Poly Pomona. I also hold an A.S. in Business Administration from Mt. San Antonio College.',
    'Some of my hobbies include playing guitar, solving 3D puzzles, collecting Lego Technic sets, reading about how F1 cars work, and playing chess.',
  ],
  photo: 'images/about.jpg',
};

export const links = {
  email: 'marco.arellano24ml@gmail.com',
  linkedin: 'https://www.linkedin.com/in/maarellano1/',
  github: 'https://github.com/mvrcoo/Portfolio',
};

// Newest first. To add a job or internship, copy one entry and edit it.
// `dates`, `location`, `bullets` and `link` are optional.
export const experience = [
  {
    role: 'Merchandise Coordinator',
    org: 'Cal Poly Rose Float',
    dates: '135th Rose Parade · 2024',
    location: 'Pomona, CA',
    bullets: [
      'Designed the merchandise line for the 75th Cal Poly Rose Float entry, “Shock N’ Roll”, in the 135th Tournament of Roses Parade.',
      'Collaborated with Angie Hormaza on a second collection of designs.',
    ],
    link: { label: 'About the entry', href: 'https://www.rosefloat.org/shock-n-roll' },
    gallery: 'rose-float',
  },
  {
    role: 'Design Participant',
    org: 'Cal Poly Rose Float',
    dates: '“Road to Reclamation”',
    location: 'Pomona, CA',
    bullets: [
      'Hands-on build and design work on the “Road to Reclamation” float, from welding the frame to finishing decorative elements.',
    ],
    gallery: 'reclamation',
  },
];

// `years` and `highlights` are optional.
export const education = [
  {
    badge: 'CPP',
    school: 'Cal Poly Pomona',
    degree: 'B.S. Finance, Real Estate & Law',
    years: '',
    highlights: [
      'Asset management portfolio simulation and report (team of three)',
      'Portfolio optimization and market data analysis in Python',
    ],
  },
  {
    badge: 'MT. SAC',
    school: 'Mt. San Antonio College',
    degree: 'A.S. Business Administration',
    years: '',
    highlights: [],
  },
];

export const projects = [
  {
    title: 'Portfolio Asset Optimization',
    description: 'Portfolio optimization using Pandas, with price data pulled from Yahoo Finance.',
    image: 'images/portfolio-optimization.jpg',
    links: [{ label: 'View PDF', href: 'https://drive.google.com/file/d/1mFjm56OogE5joQJQpY2pT0IvmE27AKmL/view' }],
    tags: ['Python', 'Pandas'],
  },
  {
    title: 'Stock Portfolio Simulation + Report',
    description: 'Asset management portfolio simulation, presented with a team of three, plus a detailed written report of the results.',
    image: 'images/portfolio-simulation.jpg',
    links: [
      { label: 'Presentation', href: 'https://drive.google.com/file/d/1Y7PZYUURwVu5k8pfYvOd9TJGw2iznXP-/view' },
      { label: 'Report', href: 'https://drive.google.com/file/d/1DKtQ9qwWEXR_hT7DIMC9rQwhWEwszaoP/view' },
    ],
    tags: ['Asset Management', 'Teamwork'],
  },
  {
    title: 'Monitoring Stock Tickers with Linux + Python',
    description: 'A research project charting stock tickers with Python scripts run from a Linux environment.',
    image: 'images/ticker-charts.jpg',
    links: [
      { label: 'Notebook', href: 'https://nbviewer.jupyter.org/github/mvrcoo/marcoaa/blob/main/Marco_Arellano_Ticker_Charts_Research_Project_.ipynb' },
      { label: 'Full report', href: 'https://drive.google.com/file/d/1T3G6lg-gpJhzsKqs17gB0t81zSgzJt7p/view?usp=sharing' },
    ],
    tags: ['Linux', 'Python', 'Jupyter'],
  },
  {
    title: 'Optimizing Portfolios with Jupyter + Python',
    description: 'Efficient frontier, market portfolio and capital market line, built in a Jupyter notebook.',
    image: 'images/efficient-frontier.jpg',
    chart: 'efficient_frontier.html',
    links: [
      { label: 'Notebook', href: 'https://nbviewer.jupyter.org/github/mvrcoo/Portfolio/blob/main/Portfolio_Optimization.ipynb' },
      { label: 'Code + plot PDF', href: 'https://drive.google.com/file/d/17c8asqNf_bnCFMtXeHM4fhFvF4UgAa4S/view?usp=sharing' },
    ],
    tags: ['Python', 'Plotly', 'Efficient Frontier'],
  },
];

export const galleries = {
  'rose-float': {
    title: 'Rose Float merchandise designs',
    images: [
      'images/rose-1.jpg',
      'images/rose-2.jpg',
      'images/rose-3.jpg',
      'images/rose-4.jpg',
      'images/rose-collab-1.jpg',
      'images/rose-collab-2.jpg',
      'images/rose-collab-3.jpg',
    ],
  },
  reclamation: {
    title: '“Road to Reclamation” build',
    images: ['images/reclamation-1.jpg', 'images/reclamation-2.jpg', 'images/reclamation-3.jpg'],
  },
};
