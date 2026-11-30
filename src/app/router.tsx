import { createBrowserRouter } from 'react-router'

import SiteLayout from '../components/layout/SiteLayout'
import HomePage from '../pages/HomePage'
import ProjectsPage from '../pages/ProjectsPage'
import AboutPage from '../pages/AboutPage'
import CVPage from '../pages/CVPage'
import ContactPage from '../pages/ContactPage'

const router = createBrowserRouter([
  {
    path: '/',
    Component: SiteLayout,
    children: [
      { index: true, Component: HomePage },
      { path: 'projects', Component: ProjectsPage },
      { path: 'about', Component: AboutPage },
      { path: 'cv', Component: CVPage },
      { path: 'contact', Component: ContactPage },
    ],
  },
])

export default router
