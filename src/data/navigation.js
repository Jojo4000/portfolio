import { projects } from './projects'

export const homeNavigation = [
  {
    id: 'home',
    label: 'Home',
  },
  {
    id: 'about',
    label: 'About',
  },
  {
    id: 'skills',
    label: 'Skills',
  },
  {
    id: 'education',
    label: 'Education',
  },
  {
    id: 'contact',
    label: 'Contact',
  },
]

export const projectNavigation = [
  {
    label: 'All Projects',
    to: '/projects',
  },

  ...projects
    .filter(
      (project) => project.showInNavigation,
    )
    .map((project) => ({
      label: project.shortTitle,
      to: `/projects/${project.slug}`,
    })),
]

export const cvNavigation = [
  {
    label: 'English CV',
    href: '/cv/Joao_Fernandes_Carvalho_CV_EN.pdf',
    fileName: 'Joao_Fernandes_Carvalho_CV_EN.pdf',
  },
  {
    label: 'CV em Português',
    href: '/cv/Joao_Fernandes_Carvalho_CV_PT.pdf',
    fileName: 'Joao_Fernandes_Carvalho_CV_PT.pdf',
  },
]