export const projects = [
  {
    id: 'gias',
    slug: 'gias-inventory-management',

    githubRepoName: 'gestor_inventario-analise_Stock_-T4-',

    title: 'GIAS — Inventory and Stock Management',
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