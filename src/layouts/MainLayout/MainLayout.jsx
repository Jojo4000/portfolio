import { Outlet } from 'react-router'

import Navbar from '../../components/layout/Navbar/Navbar'
import Footer from '../../components/layout/Footer/Footer'

import ScrollProgress from '../../components/navigation/ScrollProgress/ScrollProgress'
import BackToTop from '../../components/navigation/BackToTop/BackToTop'

import useScrollToHash from '../../hooks/useScrollToHash'

function MainLayout() {
  useScrollToHash()

  return (
    <>
      <ScrollProgress />

      <Navbar />

      <Outlet />

      <Footer />

      <BackToTop />
    </>
  )
}

export default MainLayout