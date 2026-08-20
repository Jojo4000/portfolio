export const projects = [
  {
    id: 'photo-organizer',
    slug: 'photo-organizer',

    githubRepoName: 'Organizer',

    title: 'Photo Organizer CLI',
    shortTitle: 'Photo Organizer',

    summary:
      'Python command-line application for organizing photographs safely using metadata and duplicate detection.',

    description: [
      'Photo Organizer is a Python command-line application designed to organize collections of photographs using file metadata and configurable rules.',
      'The application focuses on safe file operations by generating a preview before executing changes and by avoiding accidental overwrites.',
    ],

    status: 'Improving',

    filterTags: ['Python'],

    technologies: [
      'Python',
      'Pillow',
      'ImageHash',
      'Pytest',
    ],

    features: [
      'Recursive photo scanning',
      'EXIF capture-date extraction',
      'GPS metadata extraction',
      'Exact duplicate detection',
      'Similar-image detection',
      'Dry-run preview',
      'Safe file operations',
      'Automated tests',
    ],

    architecture:
      'Object-oriented CLI application with separated responsibilities for scanning, organization rules, duplicate detection, execution, monitoring and reporting.',

    repositoryUrl:
      'https://github.com/Jojo4000/Organizer',

    liveUrl: null,
    coverImage: null,

    featured: true,
    showInNavigation: true,
  },

  {
    id: 'gias',
    slug: 'gias-inventory-management',

    githubRepoName:
      'gestor_inventario-analise_Stock_-T4-',

    title:
      'GIAS — Inventory and Stock Management',
    shortTitle: 'GIAS',

    summary:
      'Inventory management application developed in C# for managing products, stock movements and inventory analysis.',

    description: [
      'GIAS is an inventory and stock management application designed to organize products, register stock movements and provide a clear view of current inventory.',
      'The project was developed with a structured architecture that separates presentation, application logic and data access responsibilities.',
    ],

    status: 'Completed',

    filterTags: ['C#'],

    technologies: [
      'C#',
      '.NET',
      'MVC',
      'JSON',
    ],

    features: [
      'Product management',
      'Stock movement registration',
      'Current stock calculation',
      'Low-stock identification',
      'Inventory analysis',
    ],

    architecture:
      'MVC-based architecture with separation between controllers, services, repositories and application models.',

    repositoryUrl:
      'https://github.com/Jojo4000/gestor_inventario-analise_Stock_-T4-',

    liveUrl: null,
    coverImage: null,

    featured: true,
    showInNavigation: true,
  },

  {
    id: 'portfolio',
    slug: 'portfolio',

    githubRepoName: 'portfolio',

    title:
      'Personal Developer Portfolio',
    shortTitle: 'Portfolio',

    summary:
      'Responsive portfolio application built with React and Vite to present projects, technical skills and professional experience.',

    description: [
      'This portfolio was designed and developed as a complete React application to present my software projects, technical skills, education and professional profile in a structured and responsive interface.',
      'Beyond presenting static content, the application integrates with the GitHub REST API to retrieve live repository metadata and includes reusable components, dynamic project pages, responsive navigation, persistent themes and production deployment through Vercel.',
    ],

    status: 'Live',

    filterTags: [
      'React',
      'JavaScript',
    ],

    technologies: [
      'React',
      'JavaScript',
      'CSS',
      'Vite',
      'React Router',
      'GitHub REST API',
      'Vercel',
    ],

    features: [
      'Responsive desktop and mobile interface',
      'Dark and light theme system',
      'Persistent theme preference',
      'Dynamic project pages',
      'Project filtering',
      'GitHub REST API integration',
      'Live repository metadata',
      'Browser-side API caching',
      'Responsive navigation and dropdowns',
      'Scroll progress indicator',
      'Back-to-top navigation',
      'Reveal animations',
      'Reduced-motion accessibility support',
      'SEO and social metadata',
      'Automatic deployment with Vercel',
    ],

    architecture:
      'Modular component-based React architecture with separated application routing, reusable components, page sections, data, hooks, services, configuration and styles.',

    repositoryUrl:
      'https://github.com/Jojo4000/portfolio',

    liveUrl:
      'https://portfolio-tau-virid-09t9khf8hz.vercel.app/',

    coverImage: null,

    featured: true,
    showInNavigation: true,
  },
]

export const projectFilters = [
  'All',
  ...new Set(
    projects.flatMap(
      (project) => project.filterTags,
    ),
  ),
]

export function getProjectBySlug(slug) {
  return projects.find(
    (project) => project.slug === slug,
  )
}