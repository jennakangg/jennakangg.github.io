export const bio = [
  "Hello! I am a third year PhD student at New York University, advised by Prof. Qi Sun. Currently, my research focuses on world models for games, controllable video generation, and improving the fidelity and perceptual quality of AI-generated content.  I am also interested in applying vision science to computer graphics and gen AI, to create perceptually aware and constrained generative systems.",
  "I achieved my B.S. in Computer Science at the Georgia Institute of Technology in 2024, where I was advised by Dr. Thad Starner."
];

export const publications = [
  {
    title: "Causal Diffusion for Extreme Super-Resolution in Interactive Games",
    teaser: {
      src: "/assets/img/publications/causal-diffusion.webp",
      alt: "Comparison of super-resolution methods on frames from an interactive game",
      source: "https://arxiv.org/abs/2611.26963",
      width: 800,
      height: 172
    },
    authors: "Jenna Kang*, Christina Zhang*, Colin Groth, Akshay Jindal, Stavros Diolatzis, Qi Sun",
    venue: "In Submission",
    links: [
      {
        label: "paper",
        href: "https://arxiv.org/abs/2611.26963"
      }
    ]
  },
  {
    title: "SWAM: State-Aware World Models for Multi-Agent 3D Environments",
    teaser: {
      src: "/assets/img/publications/swam.webp",
      alt: "Game inputs and rendered predictions for three multi-agent scenes",
      source: "https://arxiv.org/abs/2611.30042",
      width: 800,
      height: 299
    },
    authors: "Jenna Kang, Bingxuan Li, Colin Groth, Anatolii Evdokimov, S. Q. Zhang, Qi Sun",
    venue: "In Submission",
    links: [
      {
        label: "paper",
        href: "https://arxiv.org/abs/2611.30042"
      }
    ]
  },
  {
    title: "ArtiFix: Localizing and Repairing Artifacts in AI-Generated Videos",
    teaser: {
      src: "/assets/img/publications/artifix.webp",
      alt: "Examples of motion artifacts and the stages of the ArtiFix detection and repair pipeline",
      source: "https://arxiv.org/abs/2611.40165",
      width: 800,
      height: 222
    },
    authors: "H. Kam, Jenna Kang, N. L. Williams, S. Q. Zhang, Qi Sun",
    venue: "In Submission"
  },
  {
    title: "Infinite Gaze Generation for Videos with Autoregressive Diffusion",
    teaser: {
      src: "/assets/img/publications/infinite-gaze.webp",
      alt: "Diagram of the video gaze model showing training, inference, and one gaze point per frame",
      source: "https://www.immersivecomputinglab.org/publication/infinite-gaze/",
      width: 800,
      height: 329
    },
    authors: "Jenna Kang, Colin Groth, Tong Wu, Finley Torrens, Patsorn Sangkloy, Gordon Wetzstein, Qi Sun",
    venue: "ECCV 2026",
    links: [
      {
        label: "paper",
        href: "https://arxiv.org/abs/2603.24938"
      },
      {
        label: "code",
        href: "https://github.com/NYU-ICL/infinite-gaze-gen"
      }
    ]
  },
  {
    title: "Dichoptic Foveation",
    teaser: {
      src: "/assets/img/publications/dichoptic-foveation.webp",
      alt: "Peripheral image detail and sampling patterns compared for the left and right eye",
      source: "https://www.immersivecomputinglab.org/publication/dichoptic-foveation/",
      width: 800,
      height: 285
    },
    authors: "Henry Kam, Colin Groth, Jenna Kang, Pratham Saraf, Qi Sun, Kenneth Chen",
    venue: "SIGGRAPH",
    venueHighlight: "SIGGRAPH 2026",
    note: "[To appear]"
  },
  {
    title: "GeneVA: A Dataset of Human Annotations for Generative Text to Video Artifacts",
    teaser: {
      src: "/assets/img/publications/geneva.webp",
      alt: "Word cloud of descriptions of visual artifacts annotated in the GeneVA dataset",
      source: "https://www.immersivecomputinglab.org/publication/geneva/",
      width: 591,
      height: 408
    },
    authors: "Jenna Kang, Maria Beatriz Silva, Patsorn Sangkloy, Kenneth Chen, Niall L. Williams, Qi Sun",
    venue: "WACV",
    venueHighlight: "WACV 2026",
    links: [
      {
        label: "paper",
        href: "https://arxiv.org/pdf/2509.08818"
      },
      {
        label: "dataset info",
        href: "https://www.immersivecomputinglab.org/publication/geneva/"
      }
    ]
  },
  {
    title: "Perceptually Guided 3DGS Streaming and Rendering for Mixed Reality",
    teaser: {
      src: "/assets/img/publications/perceptual-3dgs.webp",
      alt: "Headset illustration above a scene grid showing adaptive levels of detail",
      source: "https://www.immersivecomputinglab.org/publication/perceptually-guided-3dgs-streaming-and-rendering-for-virtual-reality/",
      width: 496,
      height: 600
    },
    authors: "Yunxiang Zhang, Sai Harsha Mupparaju, Kenneth Chen, Jenna Kang, Xinyu Zhang, Maito Omori, Kazuyuki Arimatsu, Qi Sun",
    venue: "WACV",
    venueHighlight: "WACV 2026",
    links: [
      {
        label: "paper",
        href: "https://ieeexplore.ieee.org/stamp/stamp.jsp?arnumber=11491970"
      }
    ]
  },
  {
    title: "Performance Analysis of Catch-Up Eye Movements in Visual Tracking",
    teaser: {
      src: "/assets/img/publications/catch-up-eye-movements.webp",
      alt: "Soccer tracking task with the target and changes in speed marked on the scene",
      source: "/assets/pdfs/pursuit_accuracy_manuscript.pdf#page=1",
      width: 697,
      height: 420
    },
    authors: "Jenna Kang, Budmonde Duinkharjav, Niall L. Williams, Qi Sun",
    venue: "SIGGRAPH ASIA",
    venueHighlight: "SIGGRAPH ASIA 2025",
    links: [
      {
        label: "paper",
        href: "/assets/pdfs/pursuit_accuracy_manuscript.pdf"
      }
    ]
  },
  {
    title: "Towards Improving Real-Time Head-Worn Display Caption Mediated Conversations with Speaker Feedback for Hearing Conversation Partners",
    teaser: {
      src: "/assets/img/publications/head-worn-captioning.webp",
      alt: "A conversation during the captioning study alongside the tooz display glasses",
      source: "/assets/pdfs/ChiCaptioning.pdf#page=1",
      width: 1100,
      height: 485
    },
    authors: "Jenna Kang, Emily Layton, David Martin, Thad Starner",
    venue: "CHI Late-Breaking",
    venueHighlight: "CHI 2024",
    links: [
      {
        label: "paper",
        href: "/assets/pdfs/ChiCaptioning.pdf"
      }
    ]
  },
  {
    title: "Understanding Graphical Perception in Data Visualization through Vision-Language Models",
    teaser: {
      src: "/assets/img/publications/graphical-perception-neurips.webp",
      alt: "Two graphical perception tasks comparing highlighted segments in a bar chart and a pie chart",
      source: "https://arxiv.org/pdf/2411.00257#page=4",
      width: 836,
      height: 440
    },
    authors: "Jenna Kang, Grace Guo, Raj Sanjay Shah, Hanspeter Pfister, Sashank Varma",
    venue: "NeurIPS Behavioral ML Workshop",
    venueHighlight: "NeurIPS 2024",
    links: [
      {
        label: "paper",
        href: "https://arxiv.org/abs/2411.00257"
      }
    ]
  },
  {
    title: "Evaluating Visual Perception of Object Motion in Dynamic Environments",
    teaser: {
      src: "/assets/img/publications/object-motion.webp",
      alt: "Three street scenes showing the visual motion tracking task",
      source: "/assets/pdfs/motion_perception_manuscript.pdf#page=1",
      width: 800,
      height: 206
    },
    authors: "Budmonde Duinkharjav, Jenna Kang, Gavin S.P. Miller, Chang Xiao, Qi Sun",
    venue: "SIGGRAPH ASIA Journal Paper",
    venueHighlight: "SIGGRAPH ASIA 2024",
    links: [
      {
        label: "paper",
        href: "/assets/pdfs/motion_perception_manuscript.pdf"
      }
    ]
  },
  {
    title: "Stepping into AR: Exploring Optimal Positioning for Monocular Head-Worn Displays for Reading on the Go",
    teaser: {
      src: "/assets/img/publications/stepping-into-ar.webp",
      alt: "First-person view of a text message on the head-worn display while following the marked walking track",
      source: "https://figures.semanticscholar.org/56f8b6236c622d05b58bf57f8b8625f2339a1db0/3-Figure3-1.png",
      width: 466,
      height: 830
    },
    authors: "Priyanka V Mosur, Ethan I Kimmel, Parth Arora, Rajandeep Singh, Jenna Kang, Atharva R Madiwale, Thad Starner",
    venue: "UbiComp/ISWC Workshop",
    venueHighlight: "UbiComp/ISWC 2024",
    links: [
      {
        label: "paper",
        href: "https://dl.acm.org/doi/pdf/10.1145/3675094.3678383"
      }
    ]
  }
];

export const presentations = [
  {
    title: "Limits of Visual Saliency Models for AI-Generated Videos",
    teaser: {
      src: "/assets/img/publications/vss-2026-saliency.webp",
      alt: "AI-generated video frame of a pizza in a robotic kitchen, compared with recorded human gaze and predictions from ViNet and ACL-net",
      width: 1100,
      height: 625
    },
    authors: "Jenna Kang, Niall L Williams, Maria Beatriz Silva, Kenneth Chen, Patsorn Sangkloy, Qi Sun",
    venue: "Journal of Vision (JOV)",
    venueHighlight: "VSS 2026",
    note: "[to appear]"
  },
  {
    title: "Graphical Perception: Alignment of Vision-Language Models to Human Performance",
    teaser: {
      src: "/assets/img/publications/graphical-perception.webp",
      alt: "Seven chart tasks from the companion paper on graphical perception",
      source: "https://arxiv.org/pdf/2411.00257#page=2",
      width: 800,
      height: 155
    },
    authors: "Jenna Kang, Grace Guo, Raj Sanjay Shah, Hanspeter Pfister, Sashank Varma",
    venue: "Journal of Vision (JOV)",
    venueHighlight: "VSS 2025",
    links: [
      {
        label: "abstract",
        href: "https://jov.arvojournals.org/article.aspx?articleid=2810237"
      }
    ]
  }
];

const companies = {
  figma: { name: "Figma", logo: "/assets/img/companies/figma.svg" },
  roblox: { name: "Roblox", logo: "/assets/img/companies/roblox.png" },
  google: { name: "Google", logo: "/assets/img/companies/google.png" },
  dolby: { name: "Dolby Laboratories", logo: "/assets/img/companies/dolby.png" },
  amazonRobotics: { name: "Amazon Robotics", logo: "/assets/img/companies/amazon.png" },
  cyberCrucible: { name: "CyberCrucible", logo: "/assets/img/companies/cybercrucible.png" },
};

export const experience = [
  /*
  {
    company: companies.figma,
    role: "Incoming AI Applied Scientist Intern",
    dates: "(Fall 2027)",
    description: "Post-training"
  },
  {
    company: companies.roblox,
    role: "Incoming AI Applied Scientist Intern",
    dates: "(Summer 2027)",
    description: "Embodied AI"
  },
  */
  {
    company: companies.google,
    role: "Student Researcher",
    dates: "(Sept 2026 - Dec 2026)",
    description: "TBD"
  },
  {
    company: companies.dolby,
    role: "PhD Research Intern",
    dates: "(May 2025 - Aug 2025)",
    description: "Assessing and modeling color perception in scotopic/mesopic regions",
    details: "Mentors: Timo Kunkel, Jake Zuena"
  },
  {
    company: companies.amazonRobotics,
    role: "Software Engineer Intern",
    dates: "(May 2024 - Aug 2024)",
    description: "Applied Machine Learning"
  },
  {
    company: companies.amazonRobotics,
    role: "Software Engineer Intern",
    dates: "(May 2023 - Aug 2023)",
    description: "AWS: Lambda, Step Functions, CDK, DynamoDB, Cloudformation, Cloudwatch, Opensearch, API Gateway, S3, IAM"
  },
  {
    company: companies.amazonRobotics,
    role: "Software Engineer Co-op",
    dates: "(Jan 2022 - Aug 2022)",
    description: "Kotlin, Docker, Typescript, Java, React"
  },
  {
    company: companies.cyberCrucible,
    role: "Frontend Engineer Part-time",
    dates: "(Dec 2021 - Feb 2023)",
    description: "Javascript, CSS, HTML, React, ReactJS"
  }
];

export const teaching = [
  "CS-GY 9223 Virtual and Augmented Reality (NYU Tandon)",
  "CS-GY 6313 Information Visualization (NYU Tandon)",
  "CS3001 Computing and Society Spring 2024",
  "CS3001 Computing and Society Fall 2023"
];
